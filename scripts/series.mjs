import { esc, inquiryUrl } from "./ux-conversion.mjs";

const guides = {
  duplex: [
    ["Duplex outlets","Tomacorrientes dobles"],
    ["Which 118 series code should I use for a duplex outlet without USB?", "¿Qué código corresponde a una toma doble de la serie 118 sin USB?"],
    ["For a 15 A, 125 V duplex outlet without USB, use A8-[X]-28, A6-[X]-16, A5-[X]-16 or A2-G-16. A8 uses a different numbering scheme. A8-[X]-16 pairs a switch with a universal socket.",
     "Para un tomacorriente doble de 15 A y 125 V sin USB, pida A8-[X]-28, A6-[X]-16, A5-[X]-16 o A2-G-16. La serie A8 usa otra numeración. A8-[X]-16 combina un interruptor con una toma universal."]
  ],
  usb: [
    ["USB outlets","Tomas USB"],
    ["Which double wall outlets have both USB-A and USB-C?", "¿Qué tomacorrientes dobles incluyen USB-A y USB-C?"],
    ["RayFancy A5-[X]-18 and A2-G-18 each have two outlets, one USB-A port and one USB-C port. Choose A5 for a slim, flat faceplate or A2 for brushed metal. The A6 and A8 models below also have two USB ports, but the catalog does not specify the connector types.",
    "Los modelos RayFancy A5-[X]-18 y A2-G-18 tienen dos tomas, un puerto USB-A y un puerto USB-C. Elija A5 para una placa plana y delgada o A2 para un acabado de metal cepillado. Los modelos A6 y A8 de esta guía también tienen dos puertos USB, pero el catálogo no especifica los tipos de conector."]
  ],
  a8: [
    ["Frameless", "Sin marco"],
    ["Which A8 socket matches the requested outlet type?", "¿Qué tomacorriente A8 corresponde al pedido?"],
    ["A8-[X]-09 is the grounded US-style socket. A8-[X]-08 is the universal version. Send a front and rear photo of your current model to compare the outlet pattern and terminals before selecting a sample.",
    "A8-[X]-09 es el tomacorriente tipo americano con puesta a tierra. A8-[X]-08 es la versión universal. Envíe fotos del frente y del reverso de su modelo para comparar las entradas y los terminales antes de elegir una muestra."]
  ],
  a6: [
    ["Curved", "Curvos"],
    ["Which A6 models have two or three outlets?", "¿Qué modelos A6 tienen dos o tres tomas?"],
    ["The curved A6 range includes the double A6-[X]-16 and the triple A6-[X]-31. For a switch and a socket on one plate, compare A6-[X]-13 and 13-1. Include the mounting dimensions in your request.",
    "La serie A6 de perfil curvo incluye el tomacorriente doble A6-[X]-16 y el triple A6-[X]-31. Si necesita un interruptor y una toma en la misma placa, compare A6-[X]-13 y 13-1. Incluya las medidas de montaje en su consulta."]
  ],
  a5: [
    ["Slim", "De perfil delgado"],
    ["Which A5 outlet combines USB-A and USB-C?", "¿Qué tomacorriente A5 incluye USB-A y USB-C?"],
    ["A5-[X]-18 pairs two outlets with USB-A and USB-C on a slim, flat plate. A5-[X]-16 is the double outlet without USB. Ask for the USB output specifications of the exact variant before ordering.",
    "A5-[X]-18 combina dos tomas con puertos USB-A y USB-C en una placa plana y delgada. A5-[X]-16 es la versión doble sin USB. Solicite las especificaciones de salida USB de la variante elegida antes de comprar."]
  ],
  a2: [
    ["Brushed Metal", "De metal cepillado"],
    ["How do I specify an A2 finish and function?", "¿Cómo especifico el acabado y la función de la serie A2?"],
    ["For a brushed metal faceplate, compare A2-G-16 with A2-G-18. Both have two outlets. A2-G-18 also includes USB-A and USB-C. Request a close-up of the finish alongside a sample of your preferred configuration.",
    "Para una placa de metal cepillado, compare A2-G-16 y A2-G-18. Ambos tienen dos tomas. A2-G-18 también incluye USB-A y USB-C. Solicite una foto de detalle del acabado junto con una muestra de la configuración elegida."]
  ]
};
const usbCodes = ["A5-[X]-18","A2-G-18","A6-[X]-18","A8-[X]-31"];
const duplexCodes = ["A8-[X]-28","A6-[X]-16","A5-[X]-16","A2-G-16"];
const routes = key => key === "duplex"
  ? ["/duplex-outlets-15a-125v","/es-tomacorriente-doble-15a-125v"]
  : key === "usb"
  ? ["/double-wall-outlets-usb-a-usb-c","/es-tomacorriente-doble-usb-a-tipo-c"]
  : ["/"+key+"-switches-sockets", "/es-"+key+"-interruptores-tomacorrientes"];

function duplexGuide(items,i) {
  const t=(en,es)=>i?es:en;
  const finishes = [
    t("Frameless","Sin marco"),t("Curved","Curva"),t("Slim and flat","Plana y delgada"),t("Brushed metal","Metal cepillado")
  ];
  const examples=["A8-W-28","A6-W-16","A5-W-16","A2-G-16"];
  const rows=items.map((p,n)=>`<tr><th scope="row"><a href="#${esc(p.slug)}">${esc(p.model)}</a></th><td>${finishes[n]}</td><td>${examples[n]}</td></tr>`).join("");
  return `<table><caption>${t("15 A / 125 V duplex outlets by faceplate","Tomacorrientes dobles de 15 A / 125 V por tipo de placa")}</caption>
<thead><tr><th scope="col">${t("Model","Modelo")}</th><th scope="col">${t("Faceplate","Placa")}</th><th scope="col">${t("Example code","Ejemplo de código")}</th></tr></thead><tbody>${rows}</tbody></table>
<p>${t("W means white in the first three examples. A2-G-16 has a metallic gray finish. The examples show how to specify a finish when requesting a quote.","En los tres primeros ejemplos, W indica blanco. A2-G-16 tiene acabado gris metálico. Los ejemplos muestran cómo indicar el acabado al solicitar una cotización.")}</p>
<h2>${t("What should I compare before requesting a sample?","¿Qué conviene comparar antes de pedir una muestra?")}</h2>
<p>${t("A matching current and voltage rating alone does not establish a fit. Compare the front and rear photos, outlet pattern, grounding details, faceplate dimensions and mounting points with your existing product. Ask which documents are available for the exact model and destination market.","Que coincidan la corriente y el voltaje no garantiza la compatibilidad. Compare las fotos del frente y del reverso, la disposición de las entradas, la puesta a tierra, las medidas de la placa y los puntos de fijación con su producto actual. Consulte qué documentos hay para el modelo y el mercado de destino.")}</p>
<h2>${t("Example wholesale inquiry","Ejemplo de consulta mayorista")}</h2>
<p>${t("Please quote A5-W-16 in white, without USB, for [quantity] units for [market]. Please include front and rear photos and faceplate dimensions.","Solicito una cotización de [cantidad] unidades del modelo A5-W-16 en blanco, sin USB, para [mercado]. Por favor, incluyan fotos del frente y del reverso y las medidas de la placa.")}</p>`;
}

function buyingGuide(items, i) {
  const t = (en,es) => i ? es : en;
  const rows = items.map(p => {
    const ac = p.features.includes("USB-A + USB Type-C");
    const rating = p.features.includes("15A / 125V");
    const follow = t("Confirm","Por confirmar");
    return `<tr><th scope="row"><a href="#${esc(p.slug)}">${esc(p.model)}</a></th>
<td>${ac?"USB-A + USB-C":t("2 USB · types to confirm","2 USB · tipos por confirmar")}</td>
<td>${rating?"15 A / 125 V":follow}</td></tr>`;
  }).join("");
  return `<table><caption>${t("Double outlets by model","Tomacorrientes dobles por modelo")}</caption>
<thead><tr><th scope="col">${t("Model","Modelo")}</th><th scope="col">USB</th><th scope="col">${t("AC rating","Valor nominal de CA")}</th></tr></thead><tbody>${rows}</tbody></table>
<p>${t("The AC rating applies to the outlet. USB charging power must be confirmed separately. [X] is a finish code.",
"El valor de CA corresponde al tomacorriente. La potencia de carga USB se confirma por separado. [X] indica el código del acabado.")}</p>
<h2>${t("What should an importer confirm before requesting a sample?","¿Qué debe confirmar un importador antes de pedir una muestra?")}</h2>
<ol><li>${t("Match the outlet pattern and grounding arrangement to a photo of the required model.","Compare la disposición de las ranuras y la puesta a tierra con una foto del modelo requerido.")}</li>
<li>${t("Check faceplate dimensions, mounting screw spacing and available box depth against the drawing.","Revise en el plano las medidas de la placa, la distancia entre tornillos y la profundidad disponible en la caja.")}</li>
<li>${t("Ask for output per port and shared output when both ports are in use. USB-C alone does not specify charging speed.","Solicite la potencia por puerto y la potencia total al usar ambos a la vez. El conector USB-C por sí solo no indica la velocidad de carga.")}</li></ol>
<h2>${t("Does the same suffix mean the same ports?","¿El mismo sufijo indica los mismos puertos?")}</h2>
<p>${t("No. A5-[X]-18 lists USB-A and USB-C. A6-[X]-18 lists two USB ports without specifying the types. Include the full series code in your quotation request.","No. A5-[X]-18 indica USB-A y USB-C. A6-[X]-18 indica dos puertos USB sin especificar el tipo. Incluya el código completo de la serie al solicitar una cotización.")}</p>`;
}

export function seriesPages(products, domain) {
  const pages = {};
  for (const [key, [finish, question, answer]] of Object.entries(guides)) {
    const series = key.toUpperCase();
    const isDuplex = key === "duplex";
    const isGuide = key === "usb" || isDuplex;
    const items = isGuide ? (isDuplex ? duplexCodes : usbCodes).map(code => products.find(p=>p.model===code)) : products.filter(p=>p.seriesKey===key);
    if (isDuplex && items.some(p=>!p || !p.features.includes("15A / 125V") || !p.features.includes("Duplex 3-Pole") || /USB/i.test(p.name))) throw Error("Review duplex guide against catalog");
    if (key === "usb" && items.some((p,n)=>!p || p.features.includes("USB-A + USB Type-C") !== (n<2))) throw Error("Review USB buying guide against catalog");
    const paths = routes(key);
    for (const i of [0,1]) {
      const lang = i ? "es" : "en";
      const path = paths[i];
      const title = isDuplex ? ["15 A 125 V Duplex Outlets Without USB | Wholesale Guide","Tomacorriente doble 15 A 125 V sin USB | Guía mayorista"][i] : isGuide ? ["Double Wall Outlets with USB-A and USB-C | Model Guide","Tomacorriente doble con USB-A y tipo C | Guía mayorista"][i] : i ? "Interruptores y tomacorrientes "+series+" "+finish[i].toLowerCase() : series+" "+finish[i]+" Wall Switches and Sockets";
      const label = p => p.model+" · "+(i ? p.nameEs : p.name);
      const config = {
        path, lang, pageType:"CollectionPage", breadcrumbName:series,
        description: isDuplex ? ["Compare four RayFancy 118 duplex outlets without USB. Match each 15 A, 125 V model to its faceplate and finish code before requesting a wholesale quote.","Compare cuatro tomacorrientes dobles de 15 A y 125 V sin USB. Identifique el código de cada placa y acabado para solicitar una cotización mayorista."][i] : isGuide ? ["Compare RayFancy double wall outlets with USB-A and USB-C. Check four model codes, AC ratings and the details to request before ordering samples.","Compare cuatro tomacorrientes dobles RayFancy para distribuidores. Revise modelos, tipos de puerto USB y datos que conviene confirmar antes de pedir muestras."][i] : i ? "Compare "+items.length+" referencias de la serie "+series+" de RayFancy para distribución mayorista. "+answer[i].split(". ")[0]+"."
          : "Compare "+items.length+" RayFancy "+series+" catalog entries for wholesale orders. "+answer[i].split(". ")[0]+".",
        ogImage:items[0].image, ogImageAlt:label(items[0]),
        models:items.map(p=>({name:label(p),slug:p.slug}))
      };
      const cards = items.map(p=>`<article id="${esc(p.slug)}">
<img src="${esc(p.image)}" alt="${esc(label(p))}" loading="lazy">
<strong>${esc(p.model)}</strong><h3>${esc(i?p.nameEs:p.name)}</h3>
${p.features.includes("15A / 125V") ? "<p>15 A / 125 V</p>" : ""}
${isGuide ? `<p><a href="${routes(p.seriesKey)[i]}#${esc(p.slug)}">${i?"Ver serie":"View series"} ${p.seriesKey.toUpperCase()}</a></p>` : ""}
<a href="${esc(inquiryUrl((i ? "Serie "+p.seriesKey.toUpperCase()+" · "+p.nameEs : p.series+" "+p.name)+" ("+p.model+")","Bulk Order Inquiry",lang))}">${i?"Solicitar cotización":"Request a quote"} →</a></article>`).join("");
      const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | RayFancy</title>
<link rel="stylesheet" href="/assets/site-tailwind.css">
${["en","es","x-default"].map((l,j)=>`<link rel="alternate" hreflang="${l}" href="https://${domain}${paths[j%2]}">`).join("")}
<style>
body{font:16px/1.55 system-ui,sans-serif;color:#1c1d18;background:#faf9f6}
nav,main,footer{width:min(1150px,90%);margin:auto}
nav,footer{display:flex;align-items:center;gap:1.4rem;flex-wrap:wrap;padding:24px 0;border-bottom:1px solid #ddd}
nav a:first-child{margin-right:auto;letter-spacing:.14em;font-weight:800}
main a,footer a{text-decoration:underline;text-underline-offset:4px}
header{padding:clamp(36px,6vw,85px) 0 35px}
h1{font:normal clamp(32px,5vw,66px)/1.08 Georgia,serif;max-width:900px;margin:16px 0 32px}
h2{font-size:clamp(21px,3vw,28px);line-height:1.22;font-weight:600;margin:20px 0 12px}
p{max-width:77ch;margin-bottom:14px}strong,small{font-weight:700;color:#79591d;letter-spacing:.05em}
section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,255px),1fr));gap:16px;margin:25px 0 45px}
article{padding:22px;background:white;border:1px solid #e6e3dd;display:flex;flex-direction:column;scroll-margin:20px}
article:target{border-color:#89671c}article img{width:100%;height:185px;object-fit:contain;margin-bottom:18px}
h3{margin:8px 0 22px;font-size:18px}article a{margin-top:auto}
table{width:100%;max-width:790px;text-align:left;border-collapse:collapse;margin:28px 0 16px;font-size:clamp(13px,1.8vw,16px)}
caption{text-align:left;font-size:20px;font-weight:600;margin-bottom:10px}
th,td{padding:12px 7px;border-bottom:1px solid #d5d5cc;overflow-wrap:anywhere}
thead{background:#22241f;color:white}ol{list-style:decimal;padding-left:22px;max-width:76ch}li{margin:7px 0}
footer{margin-top:40px;padding-bottom:125px;border-top:1px solid #ddd}
</style></head><body>
<nav><a class="bg-primary text-white px-4 py-2" href="/">RAYFANCY</a><a href="/products">${i?"Catálogo":"Catalog"}</a><a href="${paths[1-i]}" lang="${i?"en":"es"}">${i?"English":"Español"}</a></nav>
<main><header><small>RAYFANCY / 118 / ${series}</small><h1>${esc(title)}</h1>
<h2>${question[i]}</h2><p>${answer[i]}</p>
${isDuplex ? duplexGuide(items,i) : isGuide ? buyingGuide(items,i) : ""}
${!isDuplex ? `<p><a href="${routes("duplex")[i]}">${i?"Comparar tomacorrientes dobles de 15 A y 125 V sin USB":"Compare 15 A / 125 V duplex outlets without USB"} →</a></p>` : ""}
${key === "usb" ? "" : `<p><a href="${routes("usb")[i]}">${i?"Comparar tomacorrientes dobles con USB-A y tipo C":"Compare double outlets with USB-A and USB-C"} →</a></p>`}
<a href="/downloads/RayFancy-US-118-Series-Catalog.pdf">${i?"Descargar catálogo":"Download catalog"} (PDF)</a></header>
<h2>${i?"Modelos para distribuidores":"Models for distributors"}</h2>
<p>${i?"Indique el código, el acabado, la cantidad estimada y el mercado de destino. Puede enviar su consulta en español.":"Include the model code, finish, estimated quantity and destination market in your request."}</p>
<section>${cards}</section>
<h2>${i?"Comparar otras series":"Compare other series"}</h2>
<p>${Object.keys(guides).filter(k=>k!==key && k!=="usb" && k!=="duplex").map(k=>`<a href="${routes(k)[i]}">${k.toUpperCase()} · ${guides[k][0][i]}</a>`).join(" &nbsp; / &nbsp; ")}</p>
</main><footer><a href="/about">RayFancy · Wenzhou, China</a><a href="${i?"/contact?lang=es":"/contact"}#trade-inquiry">${i?"Contacto":"Contact"}</a><a href="/privacy">${i?"Privacidad":"Privacy"}</a></footer></body></html>`;
      pages[path.slice(1)+".html"]={config,html};
    }
  }
  return pages;
}
