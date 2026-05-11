const fs = require('fs');

let text = fs.readFileSync('pdf_full_text.txt', 'utf-8');

// Normalize DÍA numbers (remove spaces between digits like "DÍA 1 0" -> "DÍA 10")
text = text.replace(/DÍA\s+(\d)\s+(\d)/g, 'DÍA $1$2');
text = text.replace(/DÍA\s+(\d)\s+(\d)/g, 'DÍA $1$2'); // Run twice for 3 digits if needed

const content = {
  metadata: {
    title: "Consagración al Sagrado Corazón de Jesús",
    subtitle: "Nuestra preparación de 33 días para consagrarnos",
    author: "Xavier Garza Ríos Eychenne",
    organization: "Espiritualidad Cielo abierto",
    verse: "“¡Mira este corazón que tanto ha amado a la humanidad y a cambio no recibe de ellos más que deshonor y desprecio. Tú, al menos, ámame”",
    verseSource: "Jesús a Santa Margarita María Alacoque"
  },
  introduction: {
    title: "Introducción",
    paragraphs: [
      "Queridos hermanos: La Consagración al Sagrado Corazón es un pacto de amor entre el alma y Dios. Nuestra Iglesia vive tiempos difíciles. Estamos en una etapa de gran confusión y oscuridad, un tiempo lleno de odio y egoísmo; por eso san Pablo nos dice: “Aprovechen el momento presente, porque estos tiempos son malvados. No sean irresponsables, sino traten de comprender cuál es la voluntad del Señor” Ef. 5, 16 - 17",
      "Sin embargo, sabemos también que donde abunda el pecado, sobreabunda la gracia. Por tanto, este es un tiempo en que Dios está derramando gracias y bendiciones para quien las quiera recibir (cfr. Rom. 5, 20).",
      "San Juan Pablo II les recordó a los presentes en el Congreso Eucarístico de 1976 en Filadelfia, Pensilvania, que estamos en medio de una batalla entre el bien y el mal. Se refiere a la batalla entre la simiente de la Mujer (los hijos de María) y la simiente de la serpiente (los seguidores del demonio), como nos dice el Libro del Génesis: “Pondré enemistad entre ti y la mujer, entre tu simiente y la suya. Él te aplastará la cabeza y tú le acecharás el talón” Gen. 3, 15",
      "Aunque esta batalla ha estado llevándose a cabo por siglos, podemos afirmar que se ha hecho más notoria desde hace algunos años, y que se está intensificando cada día. Sin embargo, el Corazón de Jesús sigue buscando a las almas para consolarlas, sanarlas, liberarlas de la esclavitud en que están, y llevarlas a la salvación.",
      "El beato Papa Pío IX, en un comentario hecho al P. Julio Chevalier, fundador de los Misioneros del Corazón de Jesús, dijo: “La Iglesia y la sociedad no tienen otra esperanza sino en el Sagrado Corazón de Jesús, es Él quien curará todos nuestros males. Pregonad y difundid por todas partes la devoción al Sagrado Corazón, ella será la salvación del mundo”.",
      "Cielo abierto ha querido unirse a esta petición del Santo Padre. El Espíritu Santo nos ha impulsado a realizar esta consagración al Sagrado Corazón de Jesús, el cual le dijo a Santa Margarita María de Alacoque en el siglo XVII: “Aquí está el Corazón que tanto amó a los hombres… y a cambio, no recibe de la mayor parte de ellos sino ingratitudes, irreverencias, sacrilegios, indiferencias y desprecios…”",
      "Nuestra Iglesia, como Madre y Maestra, nos invita cada año a dedicar todo el mes de junio a la devoción al Sagrado Corazón de Jesús, con la finalidad de que los católicos lo veneremos, honremos e imitemos de manera especial."
    ],
    promises: [
      "1. A las almas consagradas a mi Corazón, les daré las gracias necesarias para su estado de vida.",
      "2. Estableceré la paz en sus hogares.",
      "3. Los consolaré en todas sus aflicciones.",
      "4. Seré su refugio seguro durante la vida y, sobre todo, en la muerte.",
      "5. Otorgaré una gran bendición a todos sus proyectos.",
      "6. Los pecadores encontrarán en mi Corazón la fuente y el océano infinito de la misericordia.",
      "7. Las almas tibias se volverán fervorosas.",
      "8. Las almas fervorosas volarán rápidamente a la alta perfección.",
      "9. Bendeciré cada lugar donde se establezca y honre una imagen de mi Sagrado Corazón.",
      "10. Le daré al sacerdote devoto el don de tocar los corazones más endurecidos.",
      "11. Aquellos que promuevan esta devoción tendrán sus nombres escritos en mi Corazón, y nunca serán borrados.",
      "12. Te prometo… que mi todopoderoso amor otorgará a todos aquellos que comulguen el primer viernes de cada mes durante nueve meses consecutivos, la gracia de la penitencia final; no morirán en mi disgusto, ni sin recibir los sacramentos."
    ],
    closing: [
      "Al consagrarnos al Sagrado Corazón de Jesús, conseguiremos el cumplimiento de muchas de estas promesas, y Dios nos guiará con un impulso renovado a la santidad, otorgándonos un nuevo amor por la Eucaristía.",
      "En honor a los 33 años que el corazón de Jesús latió aquí en la tierra, nuestra preparación consistirá en 33 días de oraciones y aprendizaje sobre el Corazón de Jesús, y sobre nosotros mismos. Al final, nos consagraremos al Sagrado Corazón de Jesús con un compromiso formal de nuestra parte.",
      "Si por alguna razón alguien no pudiese cumplir con alguno, o algunos de los días de preparación, podrá reponer los días de preparación faltantes tan pronto pueda.",
      "Nuestra entrega a Dios no se trata de cumplir preceptos, sino de preparar el corazón para darnos totalmente a Él. Mientras más rindamos a Dios nuestra propia voluntad, más gracias recibiremos a través de nuestra consagración. Es por esto que esta consagración, al igual que las demás, se renueva cada año.",
      "¡Dios les bendiga!"
    ]
  },
  prayers: {
    title: "Oraciones diarias",
    subtitle: "Las siguientes oraciones deben ser recitadas después de la meditación de cada día.",
    items: [
      {
        id: "espiritu-santo",
        title: "ORACIÓN AL ESPÍRITU SANTO",
        content: "Ven Espíritu Santo, abre mis oídos para escuchar tu Palabra, abre mi mente para entenderla, abre mi corazón para guardarla, abre mi boca para proclamarla, y toca mi vida para llegar a la santidad. ¡Amén!"
      },
      {
        id: "padre-nuestro",
        title: "PADRE NUESTRO",
        content: "Padre nuestro que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu Reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. ¡Amén!"
      },
      {
        id: "ave-maria",
        title: "AVE MARÍA",
        content: "Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita Tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. ¡Amén!"
      },
      {
        id: "credo",
        title: "CREDO DE LOS APÓSTOLES",
        content: "Creo en Dios, Padre Todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, Nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos. Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. ¡Amén!"
      },
      {
        id: "coronilla",
        title: "CORONILLA AL SAGRADO CORAZÓN",
        content: "Se rezan cinco decenas en honor a: la agonía de Jesús en el huerto, la flagelación, la coronación de espinas, Jesús cargando la cruz, la crucifixión.\n\n• Al principio de cada decena (en la cuenta del Padre nuestro) se recita: Jesús, manso y humilde de corazón: haz mi corazón semejante al tuyo.\n• En las diez cuentas pequeñas (del Ave María) se repite: Sagrado Corazón de Jesús: ¡en Ti confío!\n• Al final de cada decena (en vez del Gloria) se recita: Mansísimo y humildísimo Corazón de Jesús, dame la gracia de ser como Tú, humilde y manso de corazón."
      },
      {
        id: "letanias",
        title: "LETANÍAS AL SAGRADO CORAZÓN DE JESÚS",
        content: "Señor, ten piedad de nosotros\nCristo, ten piedad de nosotros\nSeñor, ten piedad de nosotros\nCristo óyenos\nCristo escúchanos\n..."
      }
    ]
  },
  days: [],
  consecration: {
    title: "Consagración al Sagrado Corazón",
    subtitle: "Santa Margarita María de Alacoque",
    content: "¡Oh Sagrado Corazón de Jesús! Yo (nombre), te entrego y consagro mi persona y mi vida, mis acciones, penas y sufrimientos..."
  },
  reading: {
    title: "LA CUARTA COPA",
    author: "Luciana Rogowicz",
    content: "Estudiando el tema de las raíces judías de la eucaristía..."
  }
};

const processSection = (str) => {
    if (!str) return "";
    return str
        .replace(/\s+/g, " ")
        .replace(/\. ([A-ZÁÉÍÓÚ])/g, ".\n\n$1")
        .replace(/\(cfr\.\s+(.*?)\)/g, "(cfr. $1)\n\n")
        .replace(/\n\n\./g, ".")
        .replace(/\n\n+/g, "\n\n")
        .trim();
};

const dayRegex = /DÍA\s+(\d+)\s*\.\s*(.*?)(?=DÍA\s+\d+\s*\.|$|CONSAGRACIÓN AL SAGRADO CORAZÓN DE SANTA)/gs;

let match;
while ((match = dayRegex.exec(text)) !== null) {
    const dayId = parseInt(match[1]);
    let raw = match[0];
    
    const markers = [
        "Nos ponemos en presencia del Señor",
        "Lectura bíblica",
        "Meditación",
        "Tarea de hoy",
        "Oración"
    ];

    let sections = {};
    let lastIndex = 0;
    let currentMarker = "title";

    markers.forEach(marker => {
        let idx = raw.indexOf(marker);
        if (idx !== -1) {
            sections[currentMarker] = raw.substring(lastIndex, idx).trim();
            currentMarker = marker;
            lastIndex = idx + marker.length;
        }
    });
    sections[currentMarker] = raw.substring(lastIndex).trim();

    let title = (sections["title"] || "").replace(/DÍA\s+\d+\s*\.\s*/, "").trim();

    let biblicalRaw = sections["Lectura bíblica"] || "";
    let verse = "";
    let source = "";
    const vMatch = biblicalRaw.match(/“\s*(.*?)\s*”\s*(.*?)$/s);
    if (vMatch) {
        verse = vMatch[1].trim();
        source = vMatch[2].trim();
    } else {
        verse = biblicalRaw;
    }

    content.days.push({
        id: dayId,
        title: `DÍA ${dayId}. ${title}`,
        presence: sections["Nos ponemos en presencia del Señor"] || "En el nombre del Padre y del Hijo y del Espíritu Santo. ¡Amén!",
        intro: "", 
        biblicalReading: { verse, source },
        meditation: processSection(sections["Meditación"] || ""),
        task: processSection(sections["Tarea de hoy"] || ""),
        prayer: "Ve a las oraciones diarias."
    });
}

// Sort days just in case
content.days.sort((a, b) => a.id - b.id);

// Final checks for empty sections
content.consecration = content.consecration || { title: "", subtitle: "", content: "" };
content.reading = content.reading || { title: "", author: "", content: "" };

const finalCode = 'export const content = ' + JSON.stringify(content, null, 2) + ';';
fs.writeFileSync('app/src/data/content.js', finalCode, 'utf-8');
console.log(`Successfully regenerated content.js with ${content.days.length} days.`);
