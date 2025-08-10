type ButtonProps = {
  text: string;
};

const Button = ({ text }: ButtonProps) => {
  return (
    <button className="bg-primary text-black px-4 py-2 rounded hover:bg-primary-dark transition-colors hover:cursor-pointer font-bold">
      {text}
    </button>
  );
};
export default Button;
