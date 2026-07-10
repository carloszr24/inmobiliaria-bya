export type LabelsDictionary = {
  types: Record<string, string>
  statuses: Record<string, string>
  operations: Record<string, string>
  extras: Record<string, string>
}

export const labelsEs: LabelsDictionary = {
  types: {
    piso: 'Piso',
    casa: 'Casa',
    local: 'Local',
    terreno: 'Terreno',
    oficina: 'Oficina',
    garaje: 'Plaza de garaje',
  },
  statuses: {
    disponible: 'Disponible',
    reservado: 'Reservado',
    vendido: 'Vendido',
  },
  operations: {
    venta: 'Venta',
    alquiler: 'Alquiler',
  },
  extras: {
    garage: 'Garaje',
    elevator: 'Ascensor',
    furnished: 'Amueblado',
    heating: 'Calefacción',
    pool: 'Piscina',
    storage: 'Trastero',
    common_areas: 'Zonas comunes',
  },
}

export const labelsEn: LabelsDictionary = {
  types: {
    piso: 'Flat',
    casa: 'House',
    local: 'Commercial premises',
    terreno: 'Land',
    oficina: 'Office',
    garaje: 'Parking space',
  },
  statuses: {
    disponible: 'Available',
    reservado: 'Reserved',
    vendido: 'Sold',
  },
  operations: {
    venta: 'Sale',
    alquiler: 'Rent',
  },
  extras: {
    garage: 'Garage',
    elevator: 'Lift',
    furnished: 'Furnished',
    heating: 'Heating',
    pool: 'Swimming pool',
    storage: 'Storage room',
    common_areas: 'Common areas',
  },
}

export const labelsDe: LabelsDictionary = {
  types: {
    piso: 'Wohnung',
    casa: 'Haus',
    local: 'Gewerbe',
    terreno: 'Grundstück',
    oficina: 'Büro',
    garaje: 'Stellplatz',
  },
  statuses: {
    disponible: 'Verfügbar',
    reservado: 'Reserviert',
    vendido: 'Verkauft',
  },
  operations: {
    venta: 'Verkauf',
    alquiler: 'Miete',
  },
  extras: {
    garage: 'Garage',
    elevator: 'Aufzug',
    furnished: 'Möbliert',
    heating: 'Heizung',
    pool: 'Pool',
    storage: 'Abstellraum',
    common_areas: 'Gemeinschaftsbereiche',
  },
}
