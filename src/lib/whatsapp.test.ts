import { describe, expect, it } from "vitest";
import { contactMessage, productInquiryMessage, validateContact, whatsappUrl } from "@/lib/whatsapp";
import { products } from "@/data/catalog";

describe("whatsappUrl", () => {
  it("usa só dígitos do número e codifica a mensagem", () => {
    const url = whatsappUrl("Olá & tudo bem?", "+55 (27) 99722-1510");
    expect(url).toBe("https://wa.me/5527997221510?text=Ol%C3%A1%20%26%20tudo%20bem%3F");
  });
});

describe("mensagens", () => {
  it("cita nome e código do produto", () => {
    const product = products[0];
    const message = productInquiryMessage(product);
    expect(message).toContain(product.name);
    expect(message).toContain(product.code);
  });

  it("monta a mensagem de contato sem espaços sobrando", () => {
    expect(contactMessage({ name: " Ana ", subject: "Pedido", message: " Quero a calçola. " })).toBe(
      "Olá! Meu nome é Ana.\nAssunto: Pedido\n\nQuero a calçola.",
    );
  });

  it("aponta todos os campos inválidos", () => {
    expect(Object.keys(validateContact({ name: "", subject: "", message: "" }))).toEqual(["name", "subject", "message"]);
    expect(validateContact({ name: "Ana", subject: "Pedido", message: "Olá, tudo bem?" })).toEqual({});
  });
});
