"use client";

import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface BookingCalendarProps {
    onSelectDate: (date: Date) => void;
    selectedDate: Date | null;
}

export function BookingCalendar({ onSelectDate, selectedDate }: BookingCalendarProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());

    // Helper to get days in month
    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        return new Date(year, month + 1, 0).getDate();
    };

    // Helper to get first day offset
    const getFirstDayOfMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const blanks = Array.from({ length: firstDay }, (_, i) => i);

    const handlePrevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
    };

    const isSameDay = (d1: Date, d2: Date) => {
        return d1.getFullYear() === d2.getFullYear() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getDate() === d2.getDate();
    };

    // Mock availability: Weekends are "booked"
    const isBooked = (day: number) => {
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        const dayOfWeek = date.getDay();
        return dayOfWeek === 0 || dayOfWeek === 6; // Sun/Sat
    };

    return (
        <div className="bg-card border rounded-2xl p-4 md:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-primary" />
                    Select a Date
                </h3>
                <div className="flex items-center gap-2">
                    <button onClick={handlePrevMonth} className="p-1 hover:bg-muted rounded-full">
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="font-bold text-sm min-w-[100px] text-center">
                        {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </span>
                    <button onClick={handleNextMonth} className="p-1 hover:bg-muted rounded-full">
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                    <div key={d} className="text-center text-xs font-bold text-muted-foreground py-1">
                        {d}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
                {blanks.map(i => <div key={`blank-${i}`} />)}
                {days.map(day => {
                    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
                    const booked = isBooked(day);
                    const isSelected = selectedDate && isSameDay(date, selectedDate);

                    return (
                        <button
                            key={day}
                            disabled={booked}
                            onClick={() => onSelectDate(date)}
                            className={cn(
                                "h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-all relative group",
                                isSelected ? "bg-primary text-primary-foreground shadow-md scale-105" :
                                    booked ? "text-muted-foreground/30 bg-muted/20 cursor-not-allowed" : "hover:bg-primary/10 hover:text-primary"
                            )}
                        >
                            {day}
                            {isSelected && (
                                <span className="absolute -bottom-1 w-1 h-1 bg-white rounded-full" />
                            )}
                        </button>
                    );
                })}
            </div>

            <div className="mt-4 pt-4 border-t flex flex-wrap gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span>Selected</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                    <span>Booked / Unavailable</span>
                </div>
            </div>

            {selectedDate && (
                <div className="mt-4 bg-primary/5 border border-primary/10 rounded-xl p-3 flex items-center gap-3 animate-in slide-in-from-top-2">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <Clock className="w-4 h-4" />
                    </div>
                    <div>
                        <div className="text-xs text-muted-foreground">Tentative Booking</div>
                        <div className="font-bold text-sm">
                            {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
