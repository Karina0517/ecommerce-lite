import Image from "next/image";

interface Product {
  id: number;
  name: string;
  brand: string;
  quantity: number;
  price: number;
  currency: "COP" | "USD";
  isActive: boolean;
  category: string;
  imageUrl: string;
  createdAt: Date;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
}

interface Address {
  street: string;
  city: string;
  country: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  address: Address;
}

const products: Product[] = [
  {
    id: 1,
    name: "Laptop Gamer",
    brand: "Asus",
    quantity: 5,
    price: 4500,
    currency: "USD",
    isActive: true,
    category: "Electronics",
    imageUrl: "/images/laptop.png",
    createdAt: new Date(),
    dimensions: { width: 35, height: 25, depth: 2 },
  },
  {
    id: 2,
    name: "Smartphone",
    brand: "Samsung",
    quantity: 10,
    price: 1200,
    currency: "USD",
    isActive: true,
    category: "Electronics",
    imageUrl: "/images/samsung.webp",
    createdAt: new Date()
  },
  {
    id: 3,
    name: "Headphones",
    brand: "Sony",
    quantity: 20,
    price: 300,
    currency: "USD",
    isActive: true,
    category: "Audio",
    imageUrl: "/images/headphones.avif",
    createdAt: new Date()
  },
  {
    id: 4,
    name: "Table",
    brand: "Alfa",
    quantity: 50,
    price: 300000,
    currency: "COP",
    isActive: true,
    category: "Home",
    imageUrl: "/images/public.webp",
    createdAt: new Date()
  },
  {
    id: 5,
    name: "Mouse",
    brand: "Logitech",
    quantity: 20,
    price: 239000,
    currency: "COP",
    isActive: true,
    category: "Electronics",
    imageUrl: "/images/mouse.webp",
    createdAt: new Date(),
    dimensions: { width: 35, height: 25, depth: 2 },
  },
  {
    id: 6,
    name: "IPad",
    brand: "Apple",
    quantity: 20,
    price: 4250000,
    currency: "COP",
    isActive: true,
    category: "Electronics",
    imageUrl: "/images/ipad.avif",
    createdAt: new Date(),
    dimensions: { width: 35, height: 25, depth: 2 },
  },
  {
    id: 7,
    name: "Smartwatch",
    brand: "Huawei",
    quantity: 15,
    price: 900,
    currency: "USD",
    isActive: true,
    category: "Wearables",
    imageUrl: "/images/smartwatch.webp",
    createdAt: new Date()
  },
  {
    id: 8,
    name: "Camera",
    brand: "Canon",
    quantity: 7,
    price: 2500000,
    currency: "COP",
    isActive: true,
    category: "Photography",
    imageUrl: "/images/camera.png",
    createdAt: new Date(),
    dimensions: { width: 15, height: 10, depth: 8 },
  },
  {
    id: 9,
    name: "Bluetooth Speaker",
    brand: "JBL",
    quantity: 30,
    price: 450,
    currency: "USD",
    isActive: true,
    category: "Audio",
    imageUrl: "/images/jbl.jpg",
    createdAt: new Date()
  },
  {
    id: 10,
    name: "TV 55''",
    brand: "LG",
    quantity: 6,
    price: 2800000,
    currency: "COP",
    isActive: true,
    category: "Home",
    imageUrl: "/images/tv.webp",
    createdAt: new Date(),
    dimensions: { width: 123, height: 70, depth: 8 },
  },
  {
    id: 11,
    name: "External SSD",
    brand: "Samsung",
    quantity: 25,
    price: 350,
    currency: "USD",
    isActive: true,
    category: "Storage",
    imageUrl: "/images/external.jpg",
    createdAt: new Date(),
    dimensions: { width: 10, height: 7, depth: 1 },
  },
  {
    id: 12,
    name: "Drone",
    brand: "DJI",
    quantity: 5,
    price: 7200000,
    currency: "COP",
    isActive: true,
    category: "Gadgets",
    imageUrl: "/images/drone.webp",
    createdAt: new Date()
  },
  {
    id: 13,
    name: "VR Headset",
    brand: "Meta",
    quantity: 12,
    price: 700,
    currency: "USD",
    isActive: true,
    category: "Gaming",
    imageUrl: "/images/vr.jpg",
    createdAt: new Date(),
    dimensions: { width: 20, height: 15, depth: 10 },
  },
  {
    id: 14,
    name: "Coffee Machine",
    brand: "Nespresso",
    quantity: 10,
    price: 1200000,
    currency: "COP",
    isActive: true,
    category: "Appliances",
    imageUrl: "/images/nesspreso.png",
    createdAt: new Date()
  },
  {
    id: 15,
    name: "Air Conditioner",
    brand: "Whirlpool",
    quantity: 3,
    price: 2200,
    currency: "USD",
    isActive: true,
    category: "Home",
    imageUrl: "/images/air.webp",
    createdAt: new Date(),
    dimensions: { width: 90, height: 60, depth: 40 },
  }
];

const users: User[] = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    address: { street: "123 Main St", city: "Bogotá", country: "Colombia" },
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    address: { street: "456 Elm St", city: "Medellín", country: "Colombia" },
  },
  {
    id: 4,
    name: "Diana Torres",
    email: "diana@example.com",
    address: { street: "101 Pine Rd", city: "Barranquilla", country: "Colombia" },
  },
  {
    id: 5,
    name: "Edward Gómez",
    email: "edward@example.com",
    address: { street: "202 Maple Blvd", city: "Cartagena", country: "Colombia" },
  },
];

export default function Home() {

class Vehiculo{
  marca: string;
  modelo: string;
  color: string;

  constructor (marca:string, modelo:string, color:string){
    this.marca = marca;
    this.modelo = modelo;
    this.color = color;
  }

  acelerar (){
    console.log(`El vehículo: ${this.marca}, modelo: ${this.modelo} ha acelerado`)
  }
}

const v1 = new Vehiculo ("Mazda", "cx-30 2025","rojo")
  console.log(v1.acelerar())
  console.log(v1.color)

const v2 = new Vehiculo ("Mazda", "cx-5","Blanco")
  console.log(v2.acelerar())
  console.log(v2.color)

class Taxi extends Vehiculo {
  licencia:boolean;
  numTaximetro: number;

  constructor (marca:string, modelo:string, color:string, licencia:boolean, numTaximetro: number){

    super(marca, modelo, color)
    this.licencia = licencia;
    this.numTaximetro = numTaximetro;
    this.marca = marca;
    this.modelo = modelo;
    this.color = color;
  }

  trabajar (){
    return "El taxi está trabajando"
  }
}

const t1 = new Taxi ("Hyundai","i10","Amarillo",true,1234)
console.log(t1.acelerar())
console.log(t1.trabajar())
console.log(t1.numTaximetro)

  return (
  <div className="min-h-screen p-8">
    <main className="max-w-5xl mx-auto">
      <h1 className="text-xl font-bold mb-6"> Product List</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded p-4 text-center"
          >
          <div className="flex justify-center">
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={200}
              height={150}
              className="rounded"
            />
          </div>
            <h2 className="mt-2 text-lg font-semibold">{product.name}</h2>
            <p className="text-sm text-gray-600">{product.brand}</p>
            <p className="mt-1 font-medium">
              {product.currency} {product.price.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500">
              Category: {product.category}
            </p>
            {product.dimensions && (
              <p className="text-xs text-gray-500">
                {product.dimensions.width}x{product.dimensions.height}x
                {product.dimensions.depth} cm
              </p>
            )}
          </div>
        ))}
      </div>
    </main>
  </div>
);

}
