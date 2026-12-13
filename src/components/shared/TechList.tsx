import { useState } from "react";
import TechCard from "./TechCard";
import { technologies } from "../../Data/technologies";

const TechList = () => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const selectedTechs = technologies.filter((t) => selectedIds.includes(t.id));

  // Ek category theke ekta-i thakbe: notun nile purano ta replace hobe
  const toggle = (id: number) => {
    const tech = technologies.find((t) => t.id === id);
    if (!tech) return;

    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);

      const sameCategory = technologies
        .filter((t) => t.category === tech.category)
        .map((t) => t.id);

      return [...prev.filter((x) => !sameCategory.includes(x)), id];
    });
  };

  return (
    <section id="explore" className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-display">
            Explore the{" "}
            <span className="bg-linear-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="mt-2 text-gray-500 font-sans">
            Pick one technology per category to build your ideal stack.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1fr_300px] items-start">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {technologies.map((tech) => (
              <TechCard key={tech.id} {...tech}
                selected={selectedIds.includes(tech.id)}
                onToggle={() => toggle(tech.id)}/>
                ))}
          </div>
          <aside className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Your Stack</h3>
              {selectedTechs.length > 0 && (
                <button onClick={() => setSelectedIds([])}
                  className="text-xs font-medium text-pink-600 hover:underline">
                  Clear all
                </button>
              )}
            </div>
            <p className="mt-1 text-sm text-gray-500">
              {selectedTechs.length === 0
                ? "Select technologies to see your stack":
                `${selectedTechs.length} selected`}
            </p>
            {selectedTechs.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-gray-200 py-8 text-center text-sm text-gray-400">
                Your stack is empty
              </div>
            ) : (<ul className="mt-4 space-y-3">
                {selectedTechs.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <li
                      key={tech.id}
                      className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-xl text-sky-500">
                        <Icon />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">
                          {tech.name}
                        </p>
                        <p className="text-xs text-gray-500">{tech.category}</p>
                      </div>
                      <button
                        onClick={() => toggle(tech.id)}
                        aria-label={`Remove ${tech.name}`}
                        className="text-gray-400 hover:text-pink-600 transition">
                        ✕
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};

export default TechList;