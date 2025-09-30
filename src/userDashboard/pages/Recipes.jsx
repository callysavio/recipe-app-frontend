import { SideBar } from "../components/SideBar";
function UserRecipes() {
  return (
    <div>
      <div className="flex">
        <SideBar />
        <div className="ml-72 border-2 h-full">
            <h1>View all the recipes available on our plartform</h1>
        </div>
      </div>
    </div>
  );
}

export default UserRecipes;
