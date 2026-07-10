import type { Locale } from '@/lib/i18n/dictionaries'

type PropertyTranslation = {
  title: string
  description: string
}

const translations: Record<string, Partial<Record<Locale, PropertyTranslation>>> = {
  'casa-torrox-park': {
    en: {
      title: 'Charming two-storey house with garden in Torrox Park',
      description: `We present this welcoming detached home in one of the most peaceful and sought-after areas of Torrox: Torrox Park. Surrounded by nature in a well-kept residential setting, this house is ideal as a main residence, holiday home or rental investment.

Layout

The house is arranged over two floors, with a comfortable separation between living and sleeping areas:

Upper floor
• 3 bright, well-proportioned bedrooms
• One bedroom with access to a private balcony
• 2 full bathrooms, one en suite

Ground floor
• Spacious living-dining room with direct access to the outside
• Independent, fully equipped kitchen
• One full bathroom
• Private garden, perfect for enjoying the Mediterranean climate, outdoor dining or a relaxation area

Location

Located in an established residential area, the property is just a few minutes' drive from Torrox Costa beaches, supermarkets, restaurants and other services. The area is known for its tranquillity and excellent climate all year round, with easy road access and nearby parking.

Summary
• Detached home in Torrox Park
• 3 bedrooms
• 3 bathrooms (2 upstairs, 1 downstairs)
• Private garden
• Nearby parking
• Quiet, well-connected location

A functional, welcoming home ready to move into.

Price: €290,000
Interested parties please call 620 25 61 36`,
    },
    de: {
      title: 'Charmantes zweistöckiges Haus mit Garten in Torrox Park',
      description: `Wir präsentieren dieses einladende Einfamilienhaus in einer der ruhigsten und gefragtesten Gegenden von Torrox: Torrox Park. Umgeben von Natur in einer gepflegten Wohngegend eignet sich das Haus ideal als Hauptwohnsitz, Ferienhaus oder Mietinvestition.

Aufteilung

Das Haus erstreckt sich über zwei Etagen mit einer angenehmen Trennung zwischen Wohn- und Schlafbereich:

Obergeschoss
• 3 helle, gut geschnittene Schlafzimmer
• Ein Schlafzimmer mit Zugang zu einem privaten Balkon
• 2 vollständige Badezimmer, eines davon en suite

Erdgeschoss
• Geräumiger Wohn-Essbereich mit direktem Zugang nach draußen
• Separate, voll ausgestattete Küche
• Ein vollständiges Badezimmer
• Privater Garten, ideal für das mediterrane Klima, Essen im Freien oder eine Ruhezone

Lage

In einer etablierten Wohngegend gelegen, ist die Immobilie nur wenige Minuten mit dem Auto von den Stränden von Torrox Costa, Supermärkten, Restaurants und weiteren Einrichtungen entfernt. Die Gegend ist für ihre Ruhe und ihr ganzjährig mildes Klima bekannt, mit guter Straßenanbindung und Parkmöglichkeiten in der Nähe.

Zusammenfassung
• Einfamilienhaus in Torrox Park
• 3 Schlafzimmer
• 3 Badezimmer (2 oben, 1 unten)
• Privater Garten
• Parkplätze in der Nähe
• Ruhige, gut angebundene Lage

Ein funktionales, einladendes Zuhause, bezugsfertig.

Preis: 290.000 €
Interessenten rufen bitte an: 620 25 61 36`,
    },
  },
}

export function getPropertyTranslation(
  propertyId: string,
  locale: Locale,
  fallback: PropertyTranslation
): PropertyTranslation {
  if (locale === 'es') return fallback
  const translated = translations[propertyId]?.[locale]
  return translated ?? fallback
}
