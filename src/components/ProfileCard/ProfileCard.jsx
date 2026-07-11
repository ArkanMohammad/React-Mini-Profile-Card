import "./profileCard.css";
//props = properties in the profile card
export default function ProfileCard(props) {
  return (
    <article className="card">
      <img
        src={props.profile.avatar}
        alt={props.profile.fullName}
      />
      <h2>{props.profile.fullName}</h2>
      <h3>{props.profile.jobTitle}</h3>
      <p>{props.profile.shortBio}</p>
    </article>
  );
}