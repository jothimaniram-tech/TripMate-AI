import ReactMarkdown from "react-markdown";
import {
  Calendar,
  Compass,
  DollarSign,
  Hotel,
  Lightbulb,
  MapPin,
  Plane,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Chat } from "./Chat";

interface TravelItineraryProps {
  itinerary: string;
  isLoading: boolean;
}

interface ItinerarySection {
  title: string;
  content: string;
}

function parseSections(markdown: string): {
  intro: string;
  sections: ItinerarySection[];
} {
  const lines = markdown.split("\n");
  const sections: ItinerarySection[] = [];
  const introLines: string[] = [];
  let current: { title: string; content: string[] } | null = null;

  for (const line of lines) {
    const headingMatch = line.match(/^##\s+(.+)$/);
    if (headingMatch) {
      if (current) {
        sections.push({
          title: current.title,
          content: current.content.join("\n").trim(),
        });
      }
      current = { title: headingMatch[1].trim(), content: [] };
    } else if (current) {
      current.content.push(line);
    } else {
      introLines.push(line);
    }
  }
  if (current) {
    sections.push({
      title: current.title,
      content: current.content.join("\n").trim(),
    });
  }

  return { intro: introLines.join("\n").trim(), sections };
}

function dayNumber(title: string): string | null {
  return title.match(/\bday\s*(\d+)/i)?.[1] ?? null;
}

function iconForSection(title: string) {
  const t = title.toLowerCase();
  if (/cost|budget|price/.test(t)) return DollarSign;
  if (/accommodat|hotel|stay/.test(t)) return Hotel;
  if (/tip|recommend/.test(t)) return Lightbulb;
  if (/transport|flight/.test(t)) return Plane;
  if (/place|attraction|sight|visit/.test(t)) return MapPin;
  if (/day\s*\d+/.test(t)) return Calendar;
  return Compass;
}

export function TravelItinerary({ itinerary, isLoading }: TravelItineraryProps) {
  if (isLoading && !itinerary) {
    return (
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle>
            <Skeleton className="h-7 w-64" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-2/3" />
        </CardContent>
      </Card>
    );
  }

  if (!itinerary) return null;

  // Split the itinerary into main content and flights section
  const [mainContent, flightsSection] = itinerary.split("## Available Flights");

  // Parse flight data from markdown if available
  const flightData = flightsSection?.match(/Option \d+[\s\S]*?(?=Option|\Z)/g) || [];

  const { intro, sections } = parseSections(mainContent);
  const dayCount = sections.filter((section) => dayNumber(section.title)).length;

  return (
    <div className="space-y-10">
      <Card className="animate-fade-in transition-shadow hover:shadow-md">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-2xl text-primary">
            Your Travel Itinerary
          </CardTitle>
          {dayCount > 0 && (
            <Badge variant="secondary">{dayCount}-day plan</Badge>
          )}
        </CardHeader>
        <CardContent>
          {intro && (
            <div className="prose prose-sm md:prose-base max-w-none dark:prose-invert mb-6">
              <ReactMarkdown>{intro}</ReactMarkdown>
            </div>
          )}

          {sections.length > 0 ? (
            <Accordion
              type="multiple"
              defaultValue={sections.map((_, index) => `section-${index}`)}
              className="w-full"
            >
              {sections.map((section, index) => {
                const Icon = iconForSection(section.title);
                const day = dayNumber(section.title);
                return (
                  <AccordionItem key={index} value={`section-${index}`}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center gap-3 text-left">
                        <span
                          className={cn(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                            day
                              ? "bg-primary text-primary-foreground"
                              : "bg-accent text-accent-foreground"
                          )}
                        >
                          {day ?? <Icon className="h-3.5 w-3.5" />}
                        </span>
                        <span className="font-semibold">{section.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="prose prose-sm md:prose-base max-w-none dark:prose-invert pl-10">
                        <ReactMarkdown>{section.content}</ReactMarkdown>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          ) : (
            <div className="prose prose-sm md:prose-base lg:prose-lg max-w-none dark:prose-invert">
              <ReactMarkdown>{mainContent}</ReactMarkdown>
            </div>
          )}

          {flightsSection && (
            <>
              <Separator className="my-6" />
              <div>
                <h3 className="text-xl font-semibold mb-4 text-primary">
                  Available Flights
                </h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Option</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Airline</TableHead>
                      <TableHead>Flight Number</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {flightData.map((flight, index) => {
                      const price = flight.match(/Price: \$(\d+)/)?.[1];
                      const duration = flight.match(/Duration: (\d+)/)?.[1];
                      const airline = flight.match(/Airline: ([^\n]+)/)?.[1];
                      const flightNumber = flight.match(/Flight Number: ([^\n]+)/)?.[1];
                      const bookingToken = flight.match(/booking_token: ([^\n]+)/)?.[1];

                      return (
                        <TableRow key={index}>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">${price}</Badge>
                          </TableCell>
                          <TableCell>{duration} mins</TableCell>
                          <TableCell>{airline}</TableCell>
                          <TableCell>{flightNumber}</TableCell>
                          <TableCell>
                            <Button
                              variant="outline"
                              className="text-primary hover:text-primary/80"
                              onClick={() => {
                                window.open(
                                  `https://www.google.com/flights/booking?token=${bookingToken}`,
                                  "_blank"
                                );
                              }}
                            >
                              Book Now
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </CardContent>
      </Card>
      <Chat itinerary={itinerary} />
    </div>
  );
}
