import { redirect } from "next/navigation";

const RootPage: React.FC = () => {
  redirect("/products");
};

export default RootPage;
