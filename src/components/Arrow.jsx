const Button = () => {
  return (
      <button href='#' className="group/button inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border-0 bg-transparent py-3 pr-6 pl-5 font-semibold leading-none text-white whitespace-nowrap text-ellipsis transition-colors" aria-label="View project">
        <span className="relative grid h-[25px] w-[25px] shrink-0 place-items-center overflow-hidden rounded-full bg-transparent text-[var(--clr)]">
          <svg
            viewBox="0 0 14 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-[14px] group-hover/button:translate-x-[150%] group-hover/button:-translate-y-[150%] group-hover/button:transition-transform group-hover/button:duration-300 group-hover/button:ease-in-out group-hover/card:translate-x-[150%] group-hover/card:-translate-y-[150%] group-hover/card:transition-transform group-hover/card:duration-300 group-hover/card:ease-in-out"
            width={14}
            aria-hidden="true"
          >
            <path d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z" fill="currentColor" />
          </svg>

          <svg
            viewBox="0 0 14 15"
            fill="none"
            width={14}
            xmlns="http://www.w3.org/2000/svg"
            className="absolute h-auto w-[14px] -translate-x-[150%] translate-y-[150%] group-hover/button:translate-x-0 group-hover/button:translate-y-0 group-hover/button:transition-transform group-hover/button:duration-300 group-hover/button:ease-in-out group-hover/button:delay-100 group-hover/card:translate-x-0 group-hover/card:translate-y-0 group-hover/card:transition-transform group-hover/card:duration-300 group-hover/card:ease-in-out group-hover/card:delay-100"
            aria-hidden="true"
          >
            <path d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z" fill="currentColor" />
          </svg>
        </span>
      </button>
  );
}

export default Button;
