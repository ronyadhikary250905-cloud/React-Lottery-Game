
export default function Ticket({ ticket }) {

    return (
        <div className="ticket">

            {ticket.map((digit, index) => (
                <div className="ticket-digit" key={index}>
                    {digit}
                </div>
            ))}

        </div>
    );
}
