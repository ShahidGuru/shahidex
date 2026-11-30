/** Studio document action: block Publish unless status is "approved" and human review is ticked. */
export function guardedPublish(originalPublish) {
  return (props) => {
    const doc = props.draft || props.published;
    const ok = doc?.status === "approved" && doc?.humanReview?.approved === true;
    const action = originalPublish(props);
    return { ...action, disabled: !ok || action.disabled, title: ok ? action.title : "Only Approved, human-reviewed posts can be published" };
  };
}
