$ErrorActionPreference = 'Stop'
$base = 'http://localhost:3000'

$shapes = @(
    @{ letter = 'A'; id = 'self' }
    @{ letter = 'B'; id = 'sophia' }
    @{ letter = 'C'; id = 'james' }
    @{ letter = 'D'; id = 'margaret' }
    @{ letter = 'E'; id = 'uncle-robert' }
    @{ letter = 'F'; id = 'son-ethan' }
    @{ letter = 'G'; id = 'baby-liam' }
    @{ letter = 'H'; id = 'pd891-synth-xyz' }
)

$emDash = [char]0x2014
$curlyApos = [char]0x2019

$expectedIntro = "Notes live here $emDash a lightweight place for the detail that does not belong in a clinical field but still matters at a glance."
$expectedFacets = @(
    'Family notes, reminders, and instructions',
    'Caregiver observations and updates',
    "Details that don${curlyApos}t fit in a clinical field",
    'Context that matters between appointments'
)
$expectedBadge = 'Placeholder'
$siblingH2s = @(
    'Personal information',
    'Health basics',
    'Medical records',
    'Health timeline',
    'Profile notes',
    'Shared access'
)
$banned = @(
    'Coming soon', 'Coming in v2', 'Future release', 'TBD',
    'No data', 'Not provided',
    'Click here', 'Tap here'
)

$findings = New-Object System.Collections.ArrayList

function AddFinding([string]$shape, [string]$scenario, [string]$severity, [string]$detail) {
    $row = New-Object PSObject -Property @{
        shape = $shape; scenario = $scenario; severity = $severity; detail = $detail
    }
    [void]$findings.Add($row)
}

Write-Host ""
Write-Host "=== PD-891 automated QA sweep ===" -ForegroundColor Cyan
Write-Host "Base URL: $base"
Write-Host "Shapes to probe: $($shapes.Count)"

$cardBodies = @{}

foreach ($s in $shapes) {
    $letter = $s.letter
    $url = "$base/family-vault/$($s.id)"
    Write-Host ""
    Write-Host "--- Shape ${letter} --- $url" -ForegroundColor Yellow

    try {
        $resp = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 30
    } catch {
        AddFinding $letter 'S1' 'High' ("HTTP fetch failed: " + $_.Exception.Message)
        continue
    }

    if ($resp.StatusCode -ne 200) {
        AddFinding $letter 'S1' 'High' "HTTP $($resp.StatusCode)"
        continue
    }
    # IMPORTANT: decode the raw byte stream as UTF-8 so non-ASCII glyphs
    # (U+2014 em-dash, U+2019 curly apostrophe) survive intact. $resp.Content
    # on Windows PowerShell 5.1 uses the system codepage and corrupts them.
    $bytes = $resp.RawContentStream.ToArray()
    $html = [System.Text.Encoding]::UTF8.GetString($bytes)
    # Normalise RSC Flight chunk boundaries: when a streamed string lands
    # on a payload boundary it gets split across two `self.__next_f.push`
    # calls. Strip the boundary plumbing so content assertions still match.
    $htmlJoined = $html -replace '"\]\)</script><script>self\.__next_f\.push\(\[1,"', ''
    Write-Host "   HTTP 200, payload $($bytes.Length) bytes" -ForegroundColor Green

    # S1 structural anchors
    if ($html -notmatch 'section-profile-notes') {
        AddFinding $letter 'S1' 'High' "Missing anchor id 'section-profile-notes' in SSR payload"
    }

    # S8 all six sibling h2s present
    foreach ($h in $siblingH2s) {
        if ($html -notmatch [regex]::Escape($h)) {
            AddFinding $letter 'S8' 'High' "Missing section h2 '$h'"
        }
    }

    # S4 intro + facets + badge -- use chunk-joined HTML so Flight boundaries
    # cannot cause spurious misses.
    if ($htmlJoined -notmatch [regex]::Escape($expectedIntro)) {
        AddFinding $letter 'S4' 'High' "Intro string mismatch or drift"
    }
    foreach ($f in $expectedFacets) {
        if ($htmlJoined -notmatch [regex]::Escape($f)) {
            AddFinding $letter 'S4' 'High' "Facet missing: '$f'"
        }
    }
    if ($html -notmatch [regex]::Escape($expectedBadge)) {
        AddFinding $letter 'S4' 'High' "Badge source string 'Placeholder' missing"
    }
    if ($html -cmatch '\bPLACEHOLDER\b') {
        AddFinding $letter 'S4' 'High' "All-caps 'PLACEHOLDER' source string found -- badge drifted to uppercase"
    }

    # S4 glyph parity
    $emDashPattern = [regex]::Escape($emDash)
    $emDashHits = [regex]::Matches($html, $emDashPattern).Count
    if ($emDashHits -lt 2) {
        AddFinding $letter 'S4' 'High' ("Em-dash (U+2014) count is " + $emDashHits + ", expected at least 2")
    }
    $curlyPattern = [regex]::Escape($curlyApos)
    $curlyHits = [regex]::Matches($html, $curlyPattern).Count
    if ($curlyHits -lt 1) {
        AddFinding $letter 'S4' 'High' ("Curly apostrophe (U+2019) count is " + $curlyHits + ", expected at least 1")
    }

    # S10 banned-string sweep scoped to region near 'section-profile-notes'
    foreach ($b in $banned) {
        $pattern = 'section-profile-notes[\s\S]{0,2000}' + [regex]::Escape($b)
        if ($html -match $pattern) {
            AddFinding $letter 'S10' 'High' "Banned string '$b' near Profile Notes subtree"
        }
    }
    # hardened: 'your' / 'Your'
    if ($html -match 'section-profile-notes[\s\S]{0,2000}\byour\b') {
        AddFinding $letter 'S10' 'High' "Hardened ban: 'your' found near Profile Notes subtree"
    }
    if ($html -match 'section-profile-notes[\s\S]{0,2000}\bYour\b') {
        AddFinding $letter 'S10' 'High' "Hardened ban: 'Your' found near Profile Notes subtree"
    }
    # lowercase placeholder body word -- the capital-P badge is exempt; strip first
    $stripped = $html -replace 'Placeholder', '__BADGE__'
    if ($stripped -match 'section-profile-notes[\s\S]{0,2000}\bplaceholder\b') {
        AddFinding $letter 'S10' 'High' "Hardened ban: lowercase 'placeholder' body word near Profile Notes subtree"
    }

    # S2 capture the card body signature
    if ($html -match 'section-profile-notes([\s\S]{0,3000})') {
        $cardBodies[$letter] = $Matches[1]
    } else {
        AddFinding $letter 'S2' 'High' "Could not extract profile-notes subtree"
    }
}

# S2 fixture-neutrality diff.
# The RSC Flight stream tags every element with a per-request ref id like
# `$3ae` or `$3b4` that increments per page render. Those are stream
# plumbing, NOT content drift -- strip them before diffing.
function Normalize-FlightRefs([string]$s) {
    return ($s -replace '\$[0-9a-f]{1,4}', '$X')
}
Write-Host ""
Write-Host "=== S2 fixture-neutrality diff (reference = shape B / sophia) ===" -ForegroundColor Cyan
if ($cardBodies.ContainsKey('B')) {
    $refBody = Normalize-FlightRefs (($cardBodies['B']) -replace 'Shared access[\s\S]*', '')
    foreach ($letter in @('A','C','D','E','F','G','H')) {
        if (-not $cardBodies.ContainsKey($letter)) { continue }
        $candBody = Normalize-FlightRefs (($cardBodies[$letter]) -replace 'Shared access[\s\S]*', '')
        if ($refBody -ne $candBody) {
            $diffStart = -1
            $max = [Math]::Min($refBody.Length, $candBody.Length)
            for ($i = 0; $i -lt $max; $i++) {
                if ($refBody[$i] -ne $candBody[$i]) { $diffStart = $i; break }
            }
            $detail = "Divergence at char $diffStart (ref len=$($refBody.Length), cand len=$($candBody.Length))"
            AddFinding $letter 'S2' 'Medium' $detail
            Write-Host ("  Shape " + $letter + ": DIVERGENT -> " + $detail) -ForegroundColor Yellow
        } else {
            Write-Host ("  Shape " + $letter + ": identical to reference") -ForegroundColor Green
        }
    }
} else {
    AddFinding 'B' 'S2' 'High' "Shape B reference not captured"
}

# S11 no client JS chunk for profile-notes
Write-Host ""
Write-Host "=== S11 SSR-only contract ===" -ForegroundColor Cyan
$sophiaHtml = (Invoke-WebRequest -Uri "$base/family-vault/sophia" -UseBasicParsing).Content
$matches = [regex]::Matches($sophiaHtml, 'chunks/[^"]*profile[-_]notes[^"]*\.js')
$clientChunks = @($matches | ForEach-Object { $_.Value } | Select-Object -Unique)
if ($clientChunks.Count -gt 0) {
    AddFinding 'B' 'S11' 'Medium' ("Unexpected client chunk: " + ($clientChunks -join ', '))
    Write-Host ("  UNEXPECTED chunks: " + ($clientChunks -join ', ')) -ForegroundColor Yellow
} else {
    Write-Host "  No 'profile-notes' client chunk in SSR payload -- PASS" -ForegroundColor Green
}

# Summary
Write-Host ""
Write-Host "=== PD-891 automated sweep summary ===" -ForegroundColor Cyan
if ($findings.Count -eq 0) {
    Write-Host "  ALL AUTOMATED ASSERTIONS PASSED." -ForegroundColor Green
    Write-Host "  Covered: S1, S2, S4, S8, S10, S11."
    Write-Host "  Manual-only: S3 keyboard, S5 visual card-uniformity, S6 wizard, S7 responsive layout, S9 screen-reader."
    exit 0
} else {
    Write-Host ("  " + $findings.Count + " findings:") -ForegroundColor Red
    $findings | Format-Table -AutoSize
    exit 1
}
