'use client';

import { Card, CardHeader, CardBody, CardFooter,Divider, Image, Button } from "@heroui/react";
import Link from "next/link";

export default function VenueCardComponent({ venueData,eventDate }) {
    const parsedDate = eventDate ? new Date(eventDate) : null;
    const formattedDate = parsedDate && !Number.isNaN(parsedDate.getTime())
        ? parsedDate.toLocaleString()
        : "";

    return (

        <>
            <Divider />
            <Card className="max-w-[400px] bg-slate-200 mt-5">
                <CardHeader className="flex gap-3">
                    <div className="flex flex-col">
                        <p className="text-small">Venue Information</p>
                        <p className="text-xl">{venueData.name}</p>
                        <p className="text-xl">{formattedDate}</p>
                        
                    </div>
                </CardHeader>
                <CardBody>

                    <p>
                        {venueData.address}, {venueData.state}
                    </p>
                </CardBody>
            </Card>
        </>
    )

}