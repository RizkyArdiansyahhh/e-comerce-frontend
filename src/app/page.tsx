import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
        <h1>Merdeka!!</h1>
        <Button variant="link">Hello</Button>
        <Button variant="default">Hello</Button>
        <Button variant="outline">Hello</Button>
        <Button variant="secondary">Hello</Button>
        <Button variant="ghost">Hello</Button>
        <Button variant="destructive">Hello</Button>
      </h1>
    </div>
  );
}
