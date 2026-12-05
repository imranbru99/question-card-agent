export const metadata = {
  title: "Classroom",
  description: "How North Hall uses Question Card: admin writes, staff may add, learners turn cards in.",
};

export default function ClassroomPage() {
  return (
    <article className="prose">
      <p className="kicker">Classroom</p>
      <h1>Three roles, one board</h1>
      <p>
        ADMIN keeps the room. Helen Ward can edit roles, delete accounts, and set scoreEnabled. STAFF may add
        questions and can update names and contact details. Staff server actions refuse a role change and refuse a
        user delete. USER is the learner. Priya turns cards in and reads her own filed line.
      </p>
      <p>
        A learner has one attempt per card. The card is turned in, not drafted. Open cards on the seeded board are
        the capital of Kenya, the capital of India, and the number of sides on a hexagon. Those three do not sit
        inside the 3 of 4 line.
      </p>
      <p>
        Notices stay inside the desk. Question Card does not send email. There is no checkout, no file upload, and
        no Redis queue. The job table is the queue.
      </p>
      <p>
        Listed prices on the pricing page are a menu for a school office. They are not a payment form. Ask the desk
        if you want a room opened.
      </p>
    </article>
  );
}
