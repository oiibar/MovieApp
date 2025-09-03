import Input from "@/components/UI/Input";
import React from "react";

const SearchForm = ({
    query,
    onChange,
    onSubmit
}: {
    query: string,
    onChange: (value: string) => void;
    onSubmit: (e: React.FormEvent) => void;
}) => (
    <form className="flex gap-1" onSubmit={onSubmit}>
        <label htmlFor="search" className="sr-only">
            Search movies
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