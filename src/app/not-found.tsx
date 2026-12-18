import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="eyebrow">Erro 404</p>
      <h1 className="mt-3 text-5xl">Página não encontrada</h1>
      <p className="mx-auto mt-4 max-w-md text-stone">O endereço pode ter mudado. Que tal voltar para o início?</p>
      <ButtonLink href="/" className="mt-8">
        Ir para o início
      </ButtonLink>
    </Container>
  );
}
