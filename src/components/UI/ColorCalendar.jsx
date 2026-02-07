import { Calendar } from "react-calendar";
import moment from "moment";
import "react-calendar/dist/Calendar.css";

const ColorCalendar = (props) => {
  // const [date, setDate] = useState();
  let date;

  const { locale, calendar, onClickDay } = props;
  const isSunday = (date) => {
    return date.getDay() === 8; // Sunday is represented by 0 in JavaScript's getDay()
  };

  // Create a Set to store unique colors
  const uniqueColors = new Set();

  return (
    <div>
      <div id="calendar" className="relative overflow-hidden">
        <Calendar
          style={{ height: 500 }}
          locale={locale}
          onClickDay={(clickedDate) => {
            const dateString = moment(clickedDate).format("YYYY-MM-DD");
            const colorObject = calendar?.find((color) =>
              color?.dates_range?.includes(dateString)
            );

            if (colorObject) {
              const description = colorObject.brief;
              const title = colorObject.title;
              const id = colorObject.id;
              onClickDay({
                date: clickedDate,
                title,
                description,
                id,
              });
            }
          }}
          value={date}
          tileClassName={({ date }) => {
            const dateString = moment(date).format("YYYY-MM-DD");
            for (const color of calendar ? calendar : []) {
              if (color?.dates_range?.includes(dateString)) {
                return `bg-${color?.event_type?.color}`;
              }
            }
            return "";
          }}
          tileDisabled={({ date }) => isSunday(date)}
          calendarType="iso8601"
        />

        <style jsx global>
          {`
            ${calendar
              ?.map(
                (color) =>
                  `#calendar .bg-\\${color?.event_type?.color} { background-color: ${color?.event_type?.color} !important; }`
              )
              .join("\n")}
          `}
        </style>
      </div>
      <div className="flex  items-center justify-start px-8">
        {calendar
          .filter((event) => {
            const color = event.event_type.color;
            if (!uniqueColors.has(color)) {
              uniqueColors.add(color);
              return true;
            }
            return false;
          })
          .map((event, index) => (
            <span
              key={index}
              title={event.event_type.title}
              className="h-12 w-full flex"
              style={{ background: event.event_type.color }}
            ></span>
          ))}
      </div>
    </div>
  );
};

export default ColorCalendar;
