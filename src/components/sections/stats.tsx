import { BriefcaseMedical, Smile, Users, MapPin } from "lucide-react";
import AnimatedCounter from "@/components/ui/animated-counter";
import { ToothIcon } from "../icons/tooth-icon";

const stats = [
    {
        icon: <ToothIcon className="h-8 w-8 text-primary" strokeWidth={1.5}/>,
        value: 10,
        prefix: "",
        suffix: "+",
        label: "Anos de experiência",
    },
    {
        icon: <Users className="h-8 w-8 text-primary" strokeWidth={1.5} />,
        value: 300000,
        prefix: "+",
        suffix: "",
        label: "Pacientes atendidos",
    },
    {
        icon: <BriefcaseMedical className="h-8 w-8 text-primary" strokeWidth={1.5} />,
        value: 98,
        prefix: "",
        suffix: "%",
        label: "Satisfação dos clientes",
    },
    {
        icon: <MapPin className="h-8 w-8 text-primary" strokeWidth={1.5} />,
        value: 13,
        prefix: "",
        suffix: "+",
        label: "Clínicas pelo Brasil",
    },
]

export default function Stats() {
    return (
        <section className="bg-foreground py-16 relative overflow-hidden">
            <div className="bg-pattern-overlay opacity-5"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 sm:gap-x-2 text-center">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center">
                            {stat.icon}
                            <p className="text-3xl sm:text-4xl font-extrabold text-background mt-3">
                                <AnimatedCounter 
                                    end={stat.value} 
                                    prefix={stat.prefix} 
                                    suffix={stat.suffix} 
                                />
                            </p>
                            <p className="mt-1 text-sm text-background/80">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
