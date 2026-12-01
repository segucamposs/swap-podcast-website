import type { Metadata } from "next";
import Link from "next/link";
import BilingualDoc from "@/components/legal/BilingualDoc";

export const metadata: Metadata = {
  title: "SWAP Studio · Condiciones / Terms",
  description:
    "Condiciones del servicio de SWAP Studio. / SWAP Studio terms of service.",
};

const CONTACT_EMAIL = "somos@swapodcast.com";
const YOUTUBE_TERMS = "https://www.youtube.com/t/terms";

export default function StudioTermsPage() {
  return (
    <BilingualDoc
      es={{
        code: "es",
        label: "Español",
        eyebrow: "SWAP Studio · Condiciones",
        title: "Condiciones del servicio",
        intro: "Las reglas para usar SWAP Studio, en corto.",
        updated: "Última actualización: 1 de diciembre de 2026",
        sections: [
          {
            id: "servicio",
            title: "El servicio",
            body: (
              <p>
                SWAP Studio, de Segundo Campos y Francisco Bottaro, edita
                tu contenido por vos y lo publica en las redes
                que conectes. Precio, alcance y plazos se acuerdan por escrito
                con cada cliente; si algo de ese acuerdo choca con estas
                condiciones, vale el acuerdo.
              </p>
            ),
          },
          {
            id: "contenido",
            title: "Tu contenido",
            body: (
              <ul>
                <li>
                  Tus videos y los clips que salen de ellos son tuyos. Nos
                  das permiso para procesarlos y publicarlos solo para darte el
                  servicio.
                </li>
                <li>
                  Tenés que tener los derechos de lo que subís (imagen de las
                  personas que aparecen, música, marcas) y aceptar las condiciones de cada
                  red, incluidas las{" "}
                  <a href={YOUTUBE_TERMS} target="_blank" rel="noopener noreferrer">
                    Condiciones del Servicio de YouTube
                  </a>
                  .
                </li>
                <li>
                  Nada se publica sin tu aprobación, salvo que nos pidas por
                  escrito publicar sin revisión.
                </li>
              </ul>
            ),
          },
          {
            id: "cuentas",
            title: "Tus cuentas",
            body: (
              <p>
                Usamos las cuentas que conectás solo como se describe en la{" "}
                <Link href="/studio/privacy">política de privacidad</Link>.
                Podés desconectarlas cuando quieras.
              </p>
            ),
          },
          {
            id: "responsabilidad",
            title: "Límites",
            body: (
              <p>
                Hacemos lo posible para que el servicio funcione bien, pero
                depende de plataformas de terceros (YouTube, Instagram, TikTok)
                que pueden cambiar o fallar. No respondemos por los resultados
                de tus publicaciones ni por decisiones de esas plataformas sobre
                tus cuentas o tu contenido.
              </p>
            ),
          },
          {
            id: "fin",
            title: "Terminar",
            body: (
              <p>
                Podés dejar de usar SWAP Studio cuando quieras. Podemos
                suspender el servicio si se usa para publicar contenido que
                viola la ley o las reglas de las plataformas. Si cambiamos estas
                condiciones, te avisamos por email antes de que rijan. Se
                aplican las leyes de la República Argentina. Consultas:{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            ),
          },
        ],
      }}
      en={{
        code: "en",
        label: "English",
        eyebrow: "SWAP Studio · Terms",
        title: "Terms of service",
        intro: "The rules for using SWAP Studio, in short.",
        updated: "Last updated: December 1, 2026",
        sections: [
          {
            id: "service",
            title: "The service",
            body: (
              <p>
                SWAP Studio, run by Segundo Campos and Francisco Bottaro, edits
                your content for you and publishes them to the
                networks you connect. Price, scope and timelines are agreed in
                writing with each client; if that agreement conflicts with these
                terms, the agreement wins.
              </p>
            ),
          },
          {
            id: "content",
            title: "Your content",
            body: (
              <ul>
                <li>
                  Your videos and the clips made from them are yours. You give
                  us permission to process and publish them only to provide the
                  service.
                </li>
                <li>
                  You must hold the rights to what you upload (the image of
                  people who appear, music, brands) and accept each network&apos;s terms,
                  including the{" "}
                  <a href={YOUTUBE_TERMS} target="_blank" rel="noopener noreferrer">
                    YouTube Terms of Service
                  </a>
                  .
                </li>
                <li>
                  Nothing is published without your approval, unless you ask us
                  in writing to publish without review.
                </li>
              </ul>
            ),
          },
          {
            id: "accounts",
            title: "Your accounts",
            body: (
              <p>
                We use the accounts you connect only as described in the{" "}
                <Link href="/studio/privacy">privacy policy</Link>. You can
                disconnect them at any time.
              </p>
            ),
          },
          {
            id: "liability",
            title: "Limits",
            body: (
              <p>
                We do our best to keep the service working, but it depends on
                third-party platforms (YouTube, Instagram, TikTok) that can
                change or fail. We are not responsible for the results of your
                posts or for those platforms&apos; decisions about your accounts
                or content.
              </p>
            ),
          },
          {
            id: "ending",
            title: "Ending",
            body: (
              <p>
                You can stop using SWAP Studio at any time. We may suspend the
                service if it is used to publish content that breaks the law or
                the platforms&apos; rules. If we change these terms, we email you
                before they apply. The laws of the Argentine Republic apply.
                Questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            ),
          },
        ],
      }}
    />
  );
}
