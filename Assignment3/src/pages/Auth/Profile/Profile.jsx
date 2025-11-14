import { Helmet } from "react-helmet";
import { Add } from "../../../components/posts/Add";
import PostsList from "../../../components/posts/PostsList";
import { ProfileCard } from "../../../components/profile/ProfileCard";

export default function Profile() {
  return (
    <>
      <Helmet>
        <title>Kudo | Profile</title>
      </Helmet>
      <ProfileCard />
      <Add />

      <PostsList isProfile={true} />
    </>
  );
}
