interface CardProps {
  name: string;
  profilePic: string;
  message: string;
}

const Card = ({ name, profilePic, message }: CardProps) => {
  const cardStyle =
    "border-white bg-white rounded-md shadow-sm shadow-neutral-300 p-8 m-auto mt-48 w-85";

  return (
    <div className={cardStyle}>
      <div className="flex mb-5">
        <img
          className="mr-4 w-20"
          src={profilePic}
          alt="Sarah's Profile Picture"
        />
        <div className="self-center">
          <h3 className="font-semibold text-lg">{name}</h3>
          <p className="text-gray-500">
            @{name.split(" ").join("").toLowerCase()}
          </p>
        </div>
      </div>

      <p className="text-neutral-600">{message}</p>
    </div>
  );
};

export default Card;
