import cafe from "../assets/images/carta/boulevard-carta-desayuno-cafe-02.avif";
import pintxos from "../assets/images/carta/boulevard-carta-pinchos-comida-vermut.avif";
import platos from "../assets/images/carta/boulevard-carta-plato-tortellini.avif";

// TODO(VERIFICAR): categorías comerciales, platos, disponibilidad y precios.
export const categorias = [
  { id: "cafe", titulo: "Café", imagen: cafe, alt: "Dos tazas de café sobre una mesa" },
  { id: "pintxos", titulo: "Pintxos", imagen: pintxos, alt: "Un pintxo en un plato junto a dos vasos" },
  { id: "platos", titulo: "Platos", imagen: platos, alt: "Plato de pasta rellena con salsa y guarnición" },
] as const;
