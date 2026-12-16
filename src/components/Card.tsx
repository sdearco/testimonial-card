interface CardProps {
  name: string;
  profilePic: string;
  message: string;
}

const Card = ({ name, profilePic, message }: CardProps) => {
  const cardStyle =
    "border-white bg-white rounded-md shadow-sm shadow-neutral-400 p-6 m-auto mt-48 w-85";

  return (
    <div className={cardStyle}>
      <div className="flex items-center gap-4 mb-4">
        <img className="w-12" src={profilePic} alt="Sarah's Profile Picture" />
        <div>
          <h3 className="font-semibold text-lg">{name}</h3>
          <p className="text-neutral-600 text-sm">
            @{name.split(" ").join("").toLowerCase()}
          </p>
        </div>
      </div>

      <p className="text-neutral-600 text-base">{message}</p>
    </div>
  );
};

export default Card;
