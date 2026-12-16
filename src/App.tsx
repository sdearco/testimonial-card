import Card from "./components/Card";
import Credits from "./components/Credits";

const singleCardStyle = "max-w-7xl mx-auto";
// const multCardStyle = "grid grid-cols-4 gap-4 p-8"

const App = () => {
  return (
    <div className={singleCardStyle}>
      <Card
        name="Sarah Dole"
        profilePic="profile-thumbnail.png"
        message="I've been searching for high-quality abstract images for my design
        projects, and I'm thrilled to have found this platform. The variety and
        depth of creativity are astounding!"
      />

      <Credits />
    </div>
  );
};

export default App;

/* Sarah Dole
      @sarahdole
      I've been searching for high-quality abstract images for my design projects, 
      and I'm thrilled to have found this platform. The variety and depth of creativity are astounding! 
*/
