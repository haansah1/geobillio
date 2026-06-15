import Image from "next/image";

const projects = [
    {
        id: 1,
        title: "Luxury Modern Villa",
        location: "East Legon, Accra",
        image: "/assets/houses/house1.jpg",
    },
    {
        id: 2,
        title: "Contemporary Minimalist Interior",
        location: "Cantonments, Accra",
        image: "/assets/houses/house2.jpg",
    },
    {
        id: 3,
        title: "Modern Glass House",
        location: "Takoradi",
        image: "/assets/houses/house3.jpg",
    },
];

export function LandmarkProjects() {
    return (
        <section className="bg-[#111827] py-24 text-white">
            <div className="container mx-auto px-4 md:px-16 lg:px-24">
                {/* Header Section */}
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Our Landmark Projects
                    </h2>
                    <div className="flex justify-center">
                        <div className="h-1 w-24 bg-blue-600 rounded-full" />
                    </div>
                    <p className="max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed pt-2">
                        A glimpse into the luxury residences and commercial structures we've helped
                        shape across Accra, Kumasi, and Takoradi.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-slate-800"
                        >
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                            {/* Overlay with info - optional but nice for UX */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                                <p className="text-slate-300 text-sm">{project.location}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
