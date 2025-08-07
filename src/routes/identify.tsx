import { createFileRoute } from '@tanstack/react-router'
import { IdentificationForm } from '@/components/forms/indentification-form'

export const Route = createFileRoute('/identify')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className="h-screen flex flex-col items-center justify-center p-4 gap-10">
      <div>
        <h1>Identify yourself</h1>
        <p>How would you like to continue?</p>
      </div>

      <IdentificationForm />
    </main>
  )
}
