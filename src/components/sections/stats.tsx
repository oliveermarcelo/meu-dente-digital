import { BriefcaseMedical, HeartPulse, ShieldCheck, Video } from "lucide-react";

const stats = [
    {
        icon: <ShieldCheck className="h-10 w-10 text-white" />,
        value: "10+",
        label: "Anos no mercado",
    },
    {
        icon: <BriefcaseMedical className="h-10 w-10 text-white" />,
        value: "+300Mil",
        label: "Pacientes atendidos",
    },
    {
        icon: <HeartPulse className="h-10 w-10 text-white" />,
        value: "100%",
        label: "Satisfação dos clientes",
    },
    {
        icon: <Video className="h-10 w-10 text-white" />,
        value: "13+",
        label: "Clínicas pelo Brasil",
    },
]

export default function Stats() {
    return (
        <section className="bg-primary text-primary-foreground py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 sm:gap-8 text-center">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center">
                            {stat.icon}
                            <p className="text-4xl sm:text-5xl font-bold mt-4">{stat.value}</p>
                            <p className="mt-2 text-base font-light">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
