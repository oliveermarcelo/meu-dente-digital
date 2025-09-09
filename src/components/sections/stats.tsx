import { BriefcaseMedical, HeartPulse, ShieldCheck, Video } from "lucide-react";

const stats = [
    {
        icon: <ShieldCheck className="h-12 w-12" />,
        value: "10+",
        label: "Anos no mercado",
    },
    {
        icon: <BriefcaseMedical className="h-12 w-12" />,
        value: "+300Mil",
        label: "Pacientes atendidos",
    },
    {
        icon: <HeartPulse className="h-12 w-12" />,
        value: "100%",
        label: "Satisfação dos clientes",
    },
    {
        icon: <Video className="h-12 w-12" />,
        value: "13+",
        label: "Clínicas pelo Brasil",
    },
]

export default function Stats() {
    return (
        <section className="bg-primary text-primary-foreground py-16 sm:py-20 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center">
                            {stat.icon}
                            <p className="text-4xl sm:text-5xl font-extrabold mt-4">{stat.value}</p>
                            <p className="mt-2 text-sm sm:text-base">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
