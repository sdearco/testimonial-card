import Card from "./components/Card";
import Credits from "./components/Credits";

const App = () => {
  return (
    <div className="max-w-7xl mx-auto">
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
