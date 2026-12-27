import { GROUND, Shop, type ShopProps } from "./shop";

const bakery: ShopProps = { name: "Bakery", x: 20, width: 290, height: 330, wall: "#f7a58c", awning: "#e9503f", display: "bread" };
const bikes: ShopProps = { name: "Bike repair", x: 326, width: 300, height: 300, wall: "#fff1dc", awning: "#1f7a72", display: "bike" };
const florist: ShopProps = { name: "Florist", x: 642, width: 290, height: 345, wall: "#f6b9c6", awning: "#8d4a6b", display: "flowers" };
const cafe: ShopProps = { name: "Cafe", x: 948, width: 312, height: 312, wall: "#ffd35c", awning: "#e9503f", display: "cups" };

function Row({ label, width, shops, className }: { label: string; width: number; shops: ShopProps[]; className: string }) {
  return (
    <svg role="img" aria-label={label} viewBox={`0 0 ${width} ${GROUND}`} className={className}>
      {shops.map((shop, i) => (
        <Shop key={shop.name} {...shop} delay={i * 0.12} />
      ))}
    </svg>
  );
}

export function Street() {
  return (
    <>
      <Row
        label="A street of small shops: a bakery, a bike repair shop, a florist and a cafe"
        width={1280}
        shops={[bakery, bikes, florist, cafe]}
        className="hidden h-auto w-full sm:block"
      />
      <Row
        label="A street of small shops: a bakery and a cafe"
        width={658}
        shops={[bakery, { ...cafe, x: 326 }]}
        className="block h-auto w-full sm:hidden"
      />
    </>
  );
}
