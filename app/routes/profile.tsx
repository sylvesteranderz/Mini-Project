import { useParams } from "react-router";

export default function ProviderProfile() {
  const { providerId } = useParams();
  return <div><h1>Provider Profile — {providerId}</h1></div>;
}