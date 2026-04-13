import { zodResolver } from "@hookform/resolvers/zod";
import { type FieldValues, useForm, type UseFormProps } from "react-hook-form";

type ZodSchema = Parameters<typeof zodResolver>[0];

/**
 * Pre-configured `useForm` that wires in a Zod schema as the resolver.
 *
 * Usage:
 * ```ts
 * const LoginSchema = z.object({ email: z.string().email(), password: z.string().min(8) });
 * type LoginValues = z.infer<typeof LoginSchema>;
 *
 * const form = useZodForm<LoginValues>({
 *   schema: LoginSchema,
 *   defaultValues: { email: "", password: "" },
 * });
 * ```
 *
 * Returns the standard React Hook Form API — `register`, `handleSubmit`,
 * `formState`, etc. — with full type inference from the Zod schema.
 */
export function useZodForm<T extends FieldValues>(
  props: Omit<UseFormProps<T>, "resolver"> & { schema: ZodSchema },
) {
  const { schema, ...formProps } = props;

  // The zodResolver return type doesn't carry the generic through perfectly
  // across library boundaries, so the cast is necessary here.
  return useForm<T>({
    ...formProps,
    resolver: zodResolver(schema) as ReturnType<
      typeof useForm<T>
    >["control"]["_options"]["resolver"],
  });
}
