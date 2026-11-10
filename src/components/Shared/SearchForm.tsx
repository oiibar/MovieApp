import Input from "@/components/UI/Input";
import React from "react";

const SearchForm = ({
    query,
    onChange,
    label = "Search",
}: {
    query: string;
    onChange: (value: string) => void;
    label?: string;
}) => (
    // Results update as the user types; submitting only prevents a page reload.
    <form className="flex gap-1" role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="search" className="sr-only">
            {label}
        </label>
        <Input
            id="search"
            placeholder="Enter keywords"
            value={query}
            onChange={(e) => onChange(e.target.value)}
        />
    </form>
);

export default SearchForm;
