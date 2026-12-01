import type { Metadata } from "next";
import Link from "next/link";
import BilingualDoc from "@/components/legal/BilingualDoc";

export const metadata: Metadata = {
  title: "SWAP Studio · Privacidad / Privacy",
  description:
    "Qué datos usa SWAP Studio de tu cuenta de Google y YouTube, para qué, y cómo borrarlos. / What SWAP Studio does with your Google and YouTube data.",
};

const CONTACT_EMAIL = "somos@swapodcast.com";
const GOOGLE_POLICY =
  "https://developers.google.com/terms/api-services-user-data-policy";
const GOOGLE_PERMISSIONS = "https://myaccount.google.com/permissions";
const YOUTUBE_TERMS = "https://www.youtube.com/t/terms";
const GOOGLE_PRIVACY = "https://policies.google.com/privacy";

export default function StudioPrivacyPage() {
  return (
    <BilingualDoc
      es={{
        code: "es",
        label: "Español",
        eyebrow: "SWAP Studio · Privacidad",
        title: "Tus datos en SWAP Studio",
        intro:
          "Qué datos de tu cuenta de Google y YouTube usa SWAP Studio, para qué, con quién se comparten y cómo borrarlos.",
        updated: "Última actualización: 1 de diciembre de 2026",
        sections: [
          {
            id: "quien",
            title: "Quién es responsable",
            body: (
              <p>
                SWAP Studio es un servicio de Segundo Campos y Francisco
                Bottaro, creadores de SWAP Podcast. Cualquier consulta sobre tus
                datos va a{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Esta
                política cubre solo SWAP Studio; la del podcast está en{" "}
                <Link href="/privacidad">/privacidad</Link>.
              </p>
            ),
          },
          {
            id: "google",
            title: "Qué datos de Google usamos",
            body: (
              <>
                <p>
                  Cuando conectás tu cuenta con &ldquo;Acceder con Google&rdquo;,
                  pedimos estos permisos. Cada uno se pide por separado, y
                  algunos recién cuando usás la función que los necesita:
                </p>
                <ul>
                  <li>
                    <strong>Ver tu cuenta de YouTube</strong>{" "}
                    (youtube.readonly): el nombre e identificador de tu canal,
                    la lista de tus videos con sus títulos y descripciones, y
                    sus estadísticas públicas (vistas, me gusta, comentarios).
                    Lo usamos para encontrar cada video nuevo y para medir
                    cómo rinden los clips.
                  </li>
                  <li>
                    <strong>Ver los informes de YouTube Analytics</strong>{" "}
                    (yt-analytics.readonly): las estadísticas de tu canal y tus
                    videos, como vistas y tiempo de visualización. Las usamos
                    para medir qué funcionó y planificar lo que sigue.
                  </li>
                  <li>
                    <strong>Subir videos</strong> (youtube.upload): para
                    publicar como Shorts los clips que aprobaste, con el título
                    y la descripción que aprobaste.
                  </li>
                  <li>
                    <strong>Administrar tus videos de YouTube</strong>{" "}
                    (youtube.force-ssl): solo para cambiar el título y la
                    descripción de videos de tu canal, cuando una persona lo
                    pide desde SWAP Studio. Nunca cambiamos la privacidad ni la
                    fecha de un video, y nunca borramos videos.
                  </li>
                  <li>
                    <strong>Crear eventos en tu Google Calendar</strong>{" "}
                    (calendar.events): solo para agendar las grabaciones.
                  </li>
                  <li>
                    <strong>Tu email y nombre de Google</strong>: para crear tu
                    usuario en SWAP Studio y avisarte de tus publicaciones.
                  </li>
                </ul>
              </>
            ),
          },
          {
            id: "uso",
            title: "Para qué los usamos, y para qué no",
            body: (
              <>
                <p>
                  Usamos los datos de Google solo para darte el servicio:
                  encontrar tus videos, hacer los clips, publicarlos y
                  mostrarte cómo rinden.
                </p>
                <p>
                  El uso y la transferencia de la información recibida de las
                  APIs de Google cumplen la{" "}
                  <a href={GOOGLE_POLICY} target="_blank" rel="noopener noreferrer">
                    Política de Datos del Usuario de los Servicios de API de
                    Google
                  </a>
                  , incluidos los requisitos de Uso Limitado. En concreto:
                </p>
                <ul>
                  <li>No vendemos tus datos.</li>
                  <li>No los usamos para publicidad.</li>
                  <li>
                    No los usamos para entrenar modelos de inteligencia
                    artificial generales.
                  </li>
                  <li>
                    Ninguna persona los lee, salvo que nos des permiso, haga
                    falta para seguridad o para resolver un problema que nos
                    pediste, o lo exija la ley.
                  </li>
                </ul>
              </>
            ),
          },
          {
            id: "terceros",
            title: "Con quién se comparten",
            body: (
              <>
                <p>
                  Solo con los proveedores que necesitamos para hacer el
                  trabajo, y solo lo necesario:
                </p>
                <ul>
                  <li>
                    <strong>Hosting, base de datos y archivos</strong> (Vercel,
                    Vercel Blob, Neon, Upstash): donde corre la app y se guardan
                    tus datos y tus videos.
                  </li>
                  <li>
                    <strong>Modelos de IA</strong> (Anthropic, Google Gemini,
                    OpenAI): transcriben el audio de tus videos, eligen
                    momentos y escriben textos. Los usamos por sus APIs
                    comerciales, que no entrenan sus modelos con lo que les
                    mandamos.
                  </li>
                  <li>
                    <strong>Edición de video</strong>: parte de la edición corre
                    en una computadora del equipo de SWAP, que baja el video, lo
                    edita con ayuda de Claude (Anthropic) y lo devuelve.
                  </li>
                  <li>
                    <strong>Publicación y diseño</strong> (Zernio, Canva):
                    Zernio publica en TikTok y LinkedIn; Canva, para piezas de
                    diseño.
                  </li>
                  <li>
                    <strong>Métricas públicas</strong> (Apify): lee las
                    estadísticas públicas de tus publicaciones.
                  </li>
                  <li>
                    <strong>Avisos internos</strong> (Telegram): el equipo
                    recibe avisos sobre el estado de tus publicaciones.
                  </li>
                  <li>
                    <strong>Otras redes</strong> (Instagram, TikTok, LinkedIn):
                    solo si las conectás vos, para publicar tus clips en esas
                    cuentas.
                  </li>
                </ul>
                <p>
                  Los servidores están fuera de Argentina, principalmente en
                  Estados Unidos.
                </p>
              </>
            ),
          },
          {
            id: "cookies",
            title: "Cookies y datos en tu navegador",
            body: (
              <p>
                SWAP Studio guarda en tu navegador una cookie de sesión, el
                código de acceso, una copia local de los datos de Studio
                (incluidas estadísticas de YouTube) para que la pantalla abra
                más rápido, que se borra al cerrar sesión, y el avance de tus
                tareas. Nada de eso es de seguimiento ni de terceros, así que
                no hace falta que aceptes nada. Si lo borrás, se cierra tu
                sesión.
              </p>
            ),
          },
          {
            id: "guardado",
            title: "Cuánto tiempo los guardamos",
            body: (
              <p>
                Mientras tu cuenta esté conectada. Si desconectás SWAP Studio o
                nos pedís borrar tus datos, borramos los datos de Google que
                guardamos (incluidos los permisos de acceso) dentro de 30 días.
                Los videos que ya se publicaron en tu canal quedan en tu canal;
                los podés borrar desde YouTube.
              </p>
            ),
          },
          {
            id: "derechos",
            title: "Cómo quitar el acceso o borrar tus datos",
            body: (
              <>
                <p>
                  Podés quitarle el acceso a SWAP Studio cuando quieras desde{" "}
                  <a href={GOOGLE_PERMISSIONS} target="_blank" rel="noopener noreferrer">
                    los permisos de tu cuenta de Google
                  </a>
                  . Para ver, corregir o borrar tus datos, escribinos a{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                  Respondemos dentro de los plazos de la Ley 25.326 de
                  Protección de los Datos Personales.
                </p>
                <p>
                  Al usar SWAP Studio con YouTube también aceptás las{" "}
                  <a href={YOUTUBE_TERMS} target="_blank" rel="noopener noreferrer">
                    Condiciones del Servicio de YouTube
                  </a>{" "}
                  y se aplica la{" "}
                  <a href={GOOGLE_PRIVACY} target="_blank" rel="noopener noreferrer">
                    Política de Privacidad de Google
                  </a>
                  .
                </p>
              </>
            ),
          },
        ],
      }}
      en={{
        code: "en",
        label: "English",
        eyebrow: "SWAP Studio · Privacy",
        title: "Your data in SWAP Studio",
        intro:
          "What data from your Google and YouTube account SWAP Studio uses, why, who it is shared with, and how to delete it.",
        updated: "Last updated: December 1, 2026",
        sections: [
          {
            id: "who",
            title: "Who is responsible",
            body: (
              <p>
                SWAP Studio is a service run by Segundo Campos and Francisco
                Bottaro, the creators of SWAP Podcast. Any question about your
                data goes to{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. This
                policy covers SWAP Studio only; the podcast&apos;s policy is at{" "}
                <Link href="/privacidad">/privacidad</Link>.
              </p>
            ),
          },
          {
            id: "google",
            title: "What Google data we use",
            body: (
              <>
                <p>
                  When you connect your account with &ldquo;Sign in with
                  Google&rdquo;, we ask for these permissions. Each one is
                  requested separately, and some only when you use the feature
                  that needs it:
                </p>
                <ul>
                  <li>
                    <strong>View your YouTube account</strong>{" "}
                    (youtube.readonly): your channel&apos;s name and ID, the
                    list of your videos with their titles and descriptions, and
                    their public statistics (views, likes, comments). We use it
                    to find each new video and to measure how the clips
                    perform.
                  </li>
                  <li>
                    <strong>View YouTube Analytics reports</strong>{" "}
                    (yt-analytics.readonly): your channel&apos;s and videos&apos;
                    statistics, such as views and watch time. We use them to
                    measure what worked and plan what comes next.
                  </li>
                  <li>
                    <strong>Upload videos</strong> (youtube.upload): to publish
                    the clips you approved as Shorts, with the title and
                    description you approved.
                  </li>
                  <li>
                    <strong>Manage your YouTube videos</strong>{" "}
                    (youtube.force-ssl): only to change the title and
                    description of videos on your channel, when a person asks
                    for it in SWAP Studio. We never change a video&apos;s
                    privacy or date, and we never delete videos.
                  </li>
                  <li>
                    <strong>Create events in your Google Calendar</strong>{" "}
                    (calendar.events): only to schedule recordings.
                  </li>
                  <li>
                    <strong>Your Google email and name</strong>: to create your
                    SWAP Studio user and notify you about your posts.
                  </li>
                </ul>
              </>
            ),
          },
          {
            id: "use",
            title: "What we use it for, and what we don't",
            body: (
              <>
                <p>
                  We use Google data only to provide the service: finding your
                  videos, making the clips, publishing them and showing you
                  how they perform.
                </p>
                <p>
                  SWAP Studio&apos;s use and transfer of information received
                  from Google APIs adheres to the{" "}
                  <a href={GOOGLE_POLICY} target="_blank" rel="noopener noreferrer">
                    Google API Services User Data Policy
                  </a>
                  , including the Limited Use requirements. In particular:
                </p>
                <ul>
                  <li>We do not sell your data.</li>
                  <li>We do not use it for advertising.</li>
                  <li>
                    We do not use it to train generalized artificial
                    intelligence models.
                  </li>
                  <li>
                    No human reads it unless you give us permission, it is
                    needed for security or to fix a problem you asked us to
                    fix, or the law requires it.
                  </li>
                </ul>
              </>
            ),
          },
          {
            id: "sharing",
            title: "Who it is shared with",
            body: (
              <>
                <p>
                  Only with the providers we need to do the work, and only what
                  they need:
                </p>
                <ul>
                  <li>
                    <strong>Hosting, database and files</strong> (Vercel,
                    Vercel Blob, Neon, Upstash): where the app runs and your
                    data and videos are stored.
                  </li>
                  <li>
                    <strong>AI models</strong> (Anthropic, Google Gemini,
                    OpenAI): they transcribe your videos&apos; audio, pick
                    moments and write captions. We use their commercial APIs,
                    which do not train their models on what we send.
                  </li>
                  <li>
                    <strong>Video editing</strong>: part of the editing runs on
                    a SWAP team computer, which downloads the video, edits it
                    with help from Claude (Anthropic) and sends it back.
                  </li>
                  <li>
                    <strong>Publishing and design</strong> (Zernio, Canva):
                    Zernio publishes to TikTok and LinkedIn; Canva is used for
                    design pieces.
                  </li>
                  <li>
                    <strong>Public metrics</strong> (Apify): reads the public
                    statistics of your posts.
                  </li>
                  <li>
                    <strong>Internal alerts</strong> (Telegram): the team gets
                    alerts about the status of your posts.
                  </li>
                  <li>
                    <strong>Other networks</strong> (Instagram, TikTok,
                    LinkedIn): only if you connect them, to publish your clips
                    to those accounts.
                  </li>
                </ul>
                <p>
                  The servers are outside Argentina, mainly in the United
                  States.
                </p>
              </>
            ),
          },
          {
            id: "cookies",
            title: "Cookies and data in your browser",
            body: (
              <p>
                SWAP Studio saves in your browser a session cookie, your access
                code, a local copy of your Studio data (including YouTube
                statistics) so the screen opens faster, which is deleted when
                you sign out, and the progress of your tasks. None of it is
                tracking or third-party, so there is nothing to accept. If you
                delete it, you are signed out.
              </p>
            ),
          },
          {
            id: "retention",
            title: "How long we keep it",
            body: (
              <p>
                For as long as your account is connected. If you disconnect
                SWAP Studio or ask us to delete your data, we delete the Google
                data we store (including access permissions) within 30 days.
                Videos already published to your channel stay on your channel;
                you can delete them from YouTube.
              </p>
            ),
          },
          {
            id: "rights",
            title: "How to remove access or delete your data",
            body: (
              <>
                <p>
                  You can remove SWAP Studio&apos;s access at any time from{" "}
                  <a href={GOOGLE_PERMISSIONS} target="_blank" rel="noopener noreferrer">
                    your Google account permissions
                  </a>
                  . To see, correct or delete your data, write to{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We
                  answer within the deadlines set by Argentina&apos;s Personal
                  Data Protection Law 25.326.
                </p>
                <p>
                  By using SWAP Studio with YouTube you also agree to the{" "}
                  <a href={YOUTUBE_TERMS} target="_blank" rel="noopener noreferrer">
                    YouTube Terms of Service
                  </a>
                  , and the{" "}
                  <a href={GOOGLE_PRIVACY} target="_blank" rel="noopener noreferrer">
                    Google Privacy Policy
                  </a>{" "}
                  applies.
                </p>
              </>
            ),
          },
        ],
      }}
    />
  );
}
