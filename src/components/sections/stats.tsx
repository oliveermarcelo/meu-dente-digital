import { BriefcaseMedical, Smile, Users, MapPin } from "lucide-react";

const stats = [
    {
        icon: <Smile className="h-8 w-8 text-primary" />,
        value: "10+",
        label: "Anos de experiência",
    },
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        value: "+300 Mil",
        label: "Pacientes atendidos",
    },
    {
        icon: <BriefcaseMedical className="h-8 w-8 text-primary" />,
        value: "98%",
        label: "Satisfação dos clientes",
    },
    {
        icon: <MapPin className="h-8 w-8 text-primary" />,
        value: "13+",
        label: "Clínicas pelo Brasil",
    },
]

export default function Stats() {
    return (
        <section className="bg-secondary/50 py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 sm:gap-x-2 text-center">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center">
                            {stat.icon}
                            <p className="text-3xl sm:text-4xl font-extrabold text-foreground mt-3">{stat.value}</p>
                            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
