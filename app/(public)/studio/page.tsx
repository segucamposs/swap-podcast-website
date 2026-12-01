import type { Metadata } from "next";
import Link from "next/link";
import BilingualDoc from "@/components/legal/BilingualDoc";

export const metadata: Metadata = {
  title: "SWAP Studio",
  description:
    "SWAP Studio se saltea la edición: convierte el material de cualquier creador en contenido listo, lo publica en YouTube Shorts, Instagram y TikTok y mide cómo rinde.",
};

const CONTACT_EMAIL = "somos@swapodcast.com";

export default function StudioPage() {
  return (
    <BilingualDoc
      es={{
        code: "es",
        label: "Español",
        eyebrow: "SWAP Studio",
        title: "Grabás, y la edición ya está hecha",
        intro:
          "SWAP Studio es para cualquier creador que quiere saltearse la edición, con el contenido que sea: un video largo, tomas sueltas, un stream o un reel. Nació en SWAP Podcast y hoy lo usamos con otros creadores.",
        updated: "Última actualización: 1 de diciembre de 2026",
        sections: [
          {
            id: "que-hace",
            title: "Qué hace",
            body: (
              <ul>
                <li>
                  <strong>Toma tu material.</strong> Lo que grabaste: archivos que
                  nos pasás o videos que subís a tu canal de YouTube.
                </li>
                <li>
                  <strong>Arma el plan.</strong> Elige qué sale de cada material y
                  planifica las publicaciones de la semana.
                </li>
                <li>
                  <strong>Edita y escribe.</strong> Edita los videos con tu estilo
                  y escribe los textos con tu voz y tus reglas.
                </li>
                <li>
                  <strong>Publica.</strong> Sube el contenido a YouTube Shorts,
                  Instagram y TikTok en el horario planificado, después de que
                  los aprobás.
                </li>
                <li>
                  <strong>Mide.</strong> Lee las estadísticas de cada publicación y
                  ajusta lo que sigue según lo que funcionó.
                </li>
              </ul>
            ),
          },
          {
            id: "google",
            title: "Cómo usa tu cuenta de Google",
            body: (
              <p>
                Cuando conectás tu cuenta de Google, SWAP Studio te pide
                permiso para ver tu canal de YouTube y sus estadísticas (para
                encontrar tus videos y medir cómo rinden), subir videos (para
                publicar los clips que aprobaste), cambiar el título y la
                descripción de tus videos (cuando una persona lo pide) y crear
                eventos en tu Google Calendar (para agendar grabaciones). Nunca
                borra videos ni cambia su privacidad. El detalle está en la{" "}
                <Link href="/studio/privacy">política de privacidad</Link>.
              </p>
            ),
          },
          {
            id: "contacto",
            title: "Legal y contacto",
            body: (
              <p>
                <Link href="/studio/privacy">Política de privacidad</Link> ·{" "}
                <Link href="/studio/terms">Condiciones del servicio</Link> ·{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            ),
          },
        ],
      }}
      en={{
        code: "en",
        label: "English",
        eyebrow: "SWAP Studio",
        title: "You record. The editing is already done",
        intro:
          "SWAP Studio is for any creator who wants to skip editing, whatever the content: a long video, loose takes, a stream or a reel. It started at SWAP Podcast and we now run it for other creators.",
        updated: "Last updated: December 1, 2026",
        sections: [
          {
            id: "what",
            title: "What it does",
            body: (
              <ul>
                <li>
                  <strong>Takes your footage.</strong> Whatever you recorded: files
                  you send us or videos you upload to your YouTube channel.
                </li>
                <li>
                  <strong>Plans.</strong> It decides what comes out of each piece and
                  plans the week&apos;s posts.
                </li>
                <li>
                  <strong>Edits and writes.</strong> It edits the videos in your
                  style and writes the captions in your voice, following your rules.
                </li>
                <li>
                  <strong>Publishes.</strong> It uploads the content to YouTube
                  Shorts, Instagram and TikTok at the planned time, after you
                  approve them.
                </li>
                <li>
                  <strong>Measures.</strong> It reads each post&apos;s
                  statistics and adjusts what comes next based on what worked.
                </li>
              </ul>
            ),
          },
          {
            id: "google",
            title: "How it uses your Google account",
            body: (
              <p>
                When you connect your Google account, SWAP Studio asks for
                permission to view your YouTube channel and its statistics (to
                find your videos and measure how they perform), upload videos
                (to publish the clips you approved), change your videos&apos;
                titles and descriptions (when a person asks for it) and create
                events in your Google Calendar (to schedule recordings). It
                never deletes videos or changes their privacy. Details are in
                the{" "}
                <Link href="/studio/privacy">privacy policy</Link>.
              </p>
            ),
          },
          {
            id: "contact",
            title: "Legal and contact",
            body: (
              <p>
                <Link href="/studio/privacy">Privacy policy</Link> ·{" "}
                <Link href="/studio/terms">Terms of service</Link> ·{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            ),
          },
        ],
      }}
    />
  );
}
