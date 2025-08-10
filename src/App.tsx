import Button from "@/components/Button";
import People from "@/components/People";

const App = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-primary">
      <div>
        <div className="-z-0 absolute container rounded-[28px] w-[348px] h-[522px] bg-black flex flex-col justify-between p-4" />
        <div className="z-1 relative container rounded-3xl w-[348px] h-[522px] bg-white flex flex-col justify-between p-4 right-2 bottom-2">
          <div className="visual">
            <img
              className="rounded-2xl"
              src="/assets/images/illustration-article.svg"
              alt="visual"
            />
          </div>
          <div className="description space-y-4">
            <Button text="learning" />
            <p className="text-[14px] font-medium">Published 10 Aug 2025</p>
            <h1 className="font-extrabold text-2xl text-gray-950 hover:text-primary hover:cursor-pointer transition">
              HTML & CSS foundations
            </h1>
            <p className="text-gray-500 text-[14px] font-medium">
              These languages are the backbone of every website, defining
              structure, content, and presentation.
            </p>
          </div>
          <div className="justify-start">
            <People
              avatar="/assets/images/image-avatar.webp"
              name="Rawnak Hasan"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default App;
