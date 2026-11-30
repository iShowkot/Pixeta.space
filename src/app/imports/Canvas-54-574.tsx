function UploadAnimation() {
  return (
    <div className="h-[15px] relative shrink-0 w-[267px]" data-name="upload-animation">
      <div className="absolute font-['Orbit:Regular',_sans-serif] leading-[0] left-0 not-italic text-[12px] text-white top-0 w-[312px]">
        <p className="leading-[normal] whitespace-pre-wrap">{`<  u p l o a d   s o m e t h i n g  >`}</p>
      </div>
    </div>
  );
}

export default function Canvas() {
  return (
    <div className="bg-[#4d4d56] relative rounded-[15px] size-full" data-name="canvas">
      <div className="flex flex-col items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip px-[77px] py-0 relative size-full">
          <UploadAnimation />
        </div>
      </div>
    </div>
  );
}