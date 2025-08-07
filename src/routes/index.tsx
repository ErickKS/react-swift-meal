import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <main className="h-screen flex flex-col items-center justify-center p-4 gap-10">
      <div className="flex flex-col items-center justify-center gap-2">
        <h1 className="text-4xl font-bold">
          Swift<span className="text-primary">Meal</span>
        </h1>

        <p className="text-xl font-semibold">Quick, easy, and delicious</p>
      </div>

      <Button size={'xl'} asChild>
        <Link to="/identify">Start Your Order</Link>
      </Button>
    </main>
  )
}
