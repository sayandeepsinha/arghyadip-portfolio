import React from "react";
import { Plus } from "lucide-react";

export interface Service {
  _id?: string;
  title: string;
  description: string;
}

export function ServicesSection({ services: initialServices }: { services?: Service[] }) {
  const defaultServices: Service[] = [
    { _id: '1', title: "[ Placeholder Service ]", description: "Please add your real services in the Sanity Studio." }
  ];

  const services = initialServices && initialServices.length > 0 ? initialServices : defaultServices;

  return (
    <section className="py-24 max-w-4xl mx-auto px-4">
      <div className="text-center mb-16 space-y-4">
        <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-black"></span>
          <span className="font-medium text-sm">Services</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">Creative Design Services </h2>
      </div>

      <div className="space-y-6">
        {services.map((service, index) => (
          <div
            key={service._id || index}
            className="border border-black rounded-2xl p-8 bg-white relative hover:shadow-offset transition-shadow"
          >
            <div className="pr-16">
              <h3 className="text-3xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 font-medium leading-relaxed max-w-2xl text-lg">
                {service.description}
              </p>
            </div>
            <div className="absolute top-8 right-8 w-8 h-8 rounded-full border border-black flex items-center justify-center">
              <Plus className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
