import { Controller } from "react-hook-form";
import {Editor} from '@tinymce/tinymce-react';


export default function RTE({name,control ,label,defaultVlaue = ""}){
      return(
        <div className="w-full">
          {label && <label className="inline-block mb-1 pl-1">{label}</label>}

          <Controller
          name={name || "content"}
          control={control}
          render={({field:{onChange}})=>(
            <Editor 
            apiKey='fcas53hozwb9b1hlahc0tjujqyo59u3b76v0lgpnc102vkqr'
            initialValue={defaultVlaue}
            init={{
                initialValue: defaultVlaue,
                height:500,
                menubar:true,
                Plugins : [
                    "image",
                "advlist",
                "autolink",
                "lists",
                "link",
                "image",
                "charmap",
                "preview",
                "anchor",
                "searchreplace",
                "visualblocks",
                "code",
                "fullscreen",
                "insertdatetime",
                "media",
                "table",
                "code",
                "help",
                "wordcount",
                "anchor",
                ],
                toolbar:
            "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
            content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
            }}
            onEditorChange={onChange}/>
          )}/>
        </div>
      )
}