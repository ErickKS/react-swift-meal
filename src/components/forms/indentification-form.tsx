import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { isValidDocument } from '@/domain/validators/document'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'

const identificationFormSchema = z.object({
  document: z
    .string()
    .regex(/^\d+$/, { message: 'Document must contain only numbers.' })
    .min(11, { error: 'Document must be 11 digits long.' })
    .max(11, { error: 'Document must be exactly 11 digits.' })
    .refine(val => isValidDocument(val), { message: 'Invalid Document.' }),
})
type IdentificationFormData = z.infer<typeof identificationFormSchema>

export function IdentificationForm() {
  const createRoomForm = useForm<IdentificationFormData>({
    resolver: zodResolver(identificationFormSchema),
    defaultValues: {
      document: '',
    },
  })

  function formatDocument(value: string) {
    const digits = value.replace(/\D/g, '')
    if (digits.length <= 3) return digits
    if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`
    if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`
  }

  function handleIndentificateCustomer({ document }: IdentificationFormData) {
    console.log(document)
    createRoomForm.reset()
  }

  return (
    <div>
      <Form {...createRoomForm}>
        <form className="flex flex-col gap-4" onSubmit={createRoomForm.handleSubmit(handleIndentificateCustomer)}>
          <FormField
            control={createRoomForm.control}
            name="document"
            render={({ field }) => {
              return (
                <FormItem>
                  <FormLabel>Document (CPF)</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="000.000.000-00"
                      value={formatDocument(field.value)}
                      onChange={e => {
                        const rawValue = e.target.value.replace(/\D/g, '')
                        field.onChange(rawValue)
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )
            }}
          />

          <Button className="w-full" type="submit">
            Continue with CPF
          </Button>
        </form>
      </Form>

      <Button variant={'ghost'} size={'xl'} asChild>
        <Link to="/menu">Skip this step</Link>
      </Button>
    </div>
  )
}
