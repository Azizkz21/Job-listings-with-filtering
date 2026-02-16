import type { Position } from "../types/types";
import Badge from "../UI/Badge";
import Card from "../UI/Card";
import Stack from "../UI/Stack";

type JobPositionProps = Position & {
  handleAddFilter: (filter: string) => void;
};

export default function JobPosition({
  company,
  logo,
  new: isNew,
  featured,
  position,
  role,
  level,
  postedAt,
  contract,
  location,
  languages,
  tools,
  handleAddFilter,
}: JobPositionProps) {
  const badges: string[] = [role, level, ...languages, ...tools];

  return (
    <Card isFeatured={featured}>
      <div className="flex w-full flex-col items-stretch gap-3 sm:relative sm:flex-row sm:items-center lg:w-auto">
        <img
          className="absolute top-minus25 size-12 object-cover sm:relative sm:top-0 sm:size-32"
          src={logo}
          loading="lazy"
          alt="logo"
        />
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-1">
            <h3 className="text-base font-bold text-primary">{company}</h3>
            {isNew && (
              <span className="flex items-center justify-center rounded-full bg-primary px-3 py-2 text-xs font-bold text-white">
                NEW!
              </span>
            )}
            {featured && (
              <span className="flex items-center justify-center rounded-full bg-black px-3 py-2 text-xs font-bold text-white">
                FEATURED
              </span>
            )}
          </div>
          <h2 className="text-lg font-bold text-primary">{position}</h2>
          <Stack>
            <div className="relative text-xs font-bold text-grey800 after:ml-4 after:content-['\\2022']">
              {postedAt}
            </div>
            <div className="relative text-xs font-bold text-grey800 after:ml-4 after:content-['\\2022']">
              {contract}
            </div>
            <div className="relative text-xs font-bold text-grey800">
              {location}
            </div>
          </Stack>
        </div>
      </div>
      <div className="flex w-full flex-wrap gap-2 border-t-2 py-3 lg:w-auto lg:border-t-0">
        {badges.map((item) => (
          <Badge key={item} onClick={() => handleAddFilter(item)}>
            {item}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
