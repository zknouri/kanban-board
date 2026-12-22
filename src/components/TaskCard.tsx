import { useState } from "react";

export default function TaskCard() {
  const [descriptionShow, setDescriptionShow] = useState<boolean>(false);

  return (
    <div className="bg-linear-to-r from-blue-200 to-cyan-200 w-[95%] border border-cyan-700 rounded-2xl mt-2 p-2">
      <ul className="flex gap-0.5">
        <li className="bg-green-500 rounded-2xl p-1 text-xs">Marketing</li>
        <li className="bg-orange-500 rounded-2xl p-1 text-xs">Science</li>
      </ul>
      <h3 className="my-2">Web Developement - JavaScript - React</h3>
      <div className="flex gap-2">
        <div
          className="relative"
          onMouseEnter={() => setDescriptionShow(true)}
          onMouseLeave={() => setDescriptionShow(false)}
          onMouseOver={() => setDescriptionShow(true)}
        >
          <svg
            version="1.1"
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            width="122.88px"
            height="122.88px"
            viewBox="0 0 122.88 122.88"
            enableBackground="new 0 0 122.88 122.88"
            className="fill-zinc-700 size-5"
          >
            <g>
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M61.44,0c33.926,0,61.44,27.514,61.44,61.44c0,33.926-27.514,61.439-61.44,61.439 C27.513,122.88,0,95.366,0,61.44C0,27.514,27.513,0,61.44,0L61.44,0z M79.42,98.215H43.46v-6.053h6.757v-36.96H43.46v-4.816h16.808 c4.245,0,8.422-0.51,12.549-1.551v43.328h6.604V98.215L79.42,98.215z M63.859,21.078c2.785,0,4.975,0.805,6.571,2.396 c1.579,1.59,2.377,3.771,2.377,6.581c0,2.848-1.358,5.381-4.093,7.601c-2.751,2.22-5.941,3.338-9.577,3.338 c-2.733,0-4.905-0.765-6.569-2.297c-1.665-1.551-2.497-3.556-2.497-6.05c0-3.143,1.358-5.853,4.059-8.152 C56.83,22.219,60.072,21.078,63.859,21.078L63.859,21.078z"
              />
            </g>
          </svg>
        </div>
        <div title="Due time" className="flex gap-1">
          <svg
            version="1.1"
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            width="122.879px"
            height="110.266px"
            viewBox="0 0 122.879 110.266"
            enableBackground="new 0 0 122.879 110.266"
            className="fill-zinc-700 size-5"
          >
            <g>
              <path d="M2.921,110.266c-1.613,0-2.921-1.086-2.921-2.425s1.308-2.425,2.921-2.425h14.954c0.265-14.405,4.968-27.455,12.439-37.012 c4.651-5.95,10.374-10.556,16.779-13.321c-6.405-2.765-12.127-7.371-16.779-13.321C22.86,32.228,18.161,19.216,17.876,4.85H2.921 C1.308,4.85,0,3.764,0,2.425C0,1.086,1.308,0,2.921,0h117.036c1.615,0,2.922,1.086,2.922,2.425c0,1.339-1.307,2.425-2.922,2.425 h-15.535c-0.285,14.366-4.984,27.378-12.438,36.912c-4.652,5.95-10.375,10.556-16.779,13.321 c6.404,2.766,12.127,7.371,16.779,13.321c7.471,9.557,12.174,22.606,12.439,37.012h15.533c1.615,0,2.922,1.086,2.922,2.425 s-1.307,2.425-2.922,2.425H2.921L2.921,110.266z M24.292,11.909h73.714c0.266-1.972,0.439-3.985,0.518-6.033H23.775 C23.852,7.924,24.026,9.937,24.292,11.909L24.292,11.909z M98.523,104.291c-0.475-12.626-4.643-23.971-11.146-32.288 c-6.754-8.641-16.031-13.986-26.228-13.986s-19.474,5.346-26.229,13.986c-6.502,8.317-10.671,19.662-11.145,32.288H98.523 L98.523,104.291z" />
            </g>
          </svg>
          <p>Dec 20</p>
        </div>
      </div>
      {descriptionShow ? (
          <p className="mt-2 bg-linear-to-r from-blue-400 to-cyan-400 border border-cyan-700 rounded-2xl p-2 animate-translate-down">
            <span className="font-bold">Description:</span> Web Developement - JavaScript - React
          </p>
      ) : (
        ""
      )}
    </div>
  );
}
