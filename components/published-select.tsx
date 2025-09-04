import * as React from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function PublishedState({setState} : {setState: any}) {
    
  return (
    <Select onValueChange={(value)=>{setState(value)}}>
      <SelectTrigger className="w-full rounded">
        <SelectValue placeholder="Select a publishment state" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Published</SelectLabel>
          <SelectItem value="all">All</SelectItem>
          <SelectItem value="true">Yes</SelectItem>
          <SelectItem value="false">No</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
