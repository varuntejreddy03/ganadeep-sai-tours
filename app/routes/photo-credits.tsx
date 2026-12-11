import type { MetaFunction } from "react-router";
import { photoCredits } from "../data/credits";

export const meta: MetaFunction = () => [
  { title: "Photo credits | Ganadeep Sai Tours & Travels" },
  { name: "robots", content: "noindex" },
];

export default function PhotoCredits() {
  return (
    <div className="bg-cream">
      <div className="bg-navy-800">
        <div className="wrap py-14">
          <h1 className="text-28 font-bold text-white md:text-40">Photo credits</h1>
        </div>
      </div>
      <ul className="wrap space-y-3 py-14 text-base">
        {photoCredits.map((photo) => (
          <li key={photo.url}>
            <a href={photo.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              {photo.title}
            </a>
            {` by ${photo.author}, ${photo.license}`}
          </li>
        ))}
      </ul>
    </div>
  );
}
