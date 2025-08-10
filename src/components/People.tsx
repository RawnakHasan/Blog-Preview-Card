type PeopleProps = {
  avatar: string;
  name: string;
};

const People = ({ avatar, name }: PeopleProps) => {
  return (
    <div className="flex items-center gap-3 text-gray-950">
      <div className="size-8">
        <img className="rounded-full" src={avatar} alt={name} />
      </div>
      <h1 className="font-bold">{name}</h1>
    </div>
  );
};
export default People;
