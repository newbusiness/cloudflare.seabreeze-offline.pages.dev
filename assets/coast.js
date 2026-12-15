// Adapted from Subscribe/_PremiumCoast.cshtml and Pricing.cshtml.
const coast = `<svg class="clouds" viewBox="0 0 520 170" aria-hidden="true" fill="var(--bs-white)">
                            <path transform="translate(38 0)" d="M0 108Q3 91 26 92C32 54 88 50 99 83Q123 76 133 96Q151 94 158 108Z"/>
                            <path transform="translate(323 0)" d="M0 116Q5 103 20 104Q29 83 51 93C65 65 108 74 111 100Q133 99 138 116Z"/>
                            <path transform="translate(242 0)" d="M0 38Q3 28 17 28C23 3 58 6 63 25Q83 24 87 38Z"/>
                        </svg>
    <svg class="scene" viewBox="0 -14 520 180" aria-hidden="true" fill="var(--bs-primary)">
        <circle cx="375" cy="94" r="49" fill="var(--bs-warning)"/>
        <path opacity=".16" d="M0 67Q52 43 106 68T221 88L302 111H0ZM520 75Q475 60 422 98L380 111H520Z"/>
        <path opacity=".46" d="M0 84Q44 62 111 89L179 110H0ZM520 84L476 91L427 111H520Z"/>
        <path d="M0 95H115L185 108H520V166H0Z" opacity=".32"/>
        <g class="glints" stroke="var(--bs-white)" stroke-width="2.5" stroke-linecap="round">
            <path d="M345 113H404M363 119H387M105 115H133M451 112H470"/>
        </g>

        <g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                <g class="gull lead" transform="translate(102 36)">
                    <g transform="scale(1)">
                        <path class="wing" d="M0 0Q5-8 14-7"/>
                        <g transform="scale(-1 1)">
                            <path class="wing" d="M0 0Q5-8 14-7"/>
                        </g>
                    </g>
                </g>
                <g class="gull companion" transform="translate(141 51)">
                    <g transform="scale(.78)">
                        <path class="wing" d="M0 0Q5-8 14-7"/>
                        <g transform="scale(-1 1)">
                            <path class="wing" d="M0 0Q5-8 14-7"/>
                        </g>
                    </g>
                </g>
                <g class="gull distant" transform="translate(75 23)">
                    <g transform="scale(.58)">
                        <path class="wing" d="M0 0Q5-8 14-7"/>
                        <g transform="scale(-1 1)">
                            <path class="wing" d="M0 0Q5-8 14-7"/>
                        </g>
                    </g>
                </g>
        </g>

        <!-- Anchored in the shallows, behind the passing craft. -->
        <g transform="translate(55 99) scale(.9)" fill="var(--bs-dark)">
            <path class="rod" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M1-9Q20-33 39-25"/>
            <g class="fishing-line">
                <path fill="none" stroke="currentColor" opacity=".7" d="M0 0L4 25"/>
                <circle cx="4" cy="24" r="2" fill="var(--bs-danger)"/>
            </g>
            <svg y="-60" width="96" height="60" viewBox="0 -60 96 60" overflow="hidden">
                <g class="catch">
                    <path fill="var(--bs-warning)" stroke="var(--bs-dark)" stroke-width="1.2"
                          d="M0 0Q10 6 2 15L6 21L0 19L-6 21L-2 15Q-10 6 0 0Z"/>
                    <path fill="var(--bs-danger)" d="M-4 8L-8 11L-4 12ZM3 7L7 10L4 11Z"/>
                    <circle cx="1" cy="4" r="1.3"/>
                </g>
            </svg>
            <path class="splash foam" d="M65 0L58-6M69-3L68-11M73-2L79-9M76 0L84-3"/>
            <g transform="translate(-6 -31)">
                <path class="surprise" fill="var(--bs-danger)" stroke="var(--bs-white)" stroke-width="1.3"
                      d="M-3-8L-5-24Q0-27 5-24L3-8ZM-3-3A3 3 0 1 0 3-3A3 3 0 1 0-3-3Z"/>
            </g>
            <circle cx="-5" cy="-21" r="3.6"/>
            <path fill="var(--bs-warning)" d="M-10-22Q-8-30-2-24L2-23V-22Z"/>
            <path d="M-12-6L-9-16Q-6-20-2-16L-1-10L6-9L8-5Z"/>
            <path fill="none" stroke="var(--bs-dark)" stroke-width="3" stroke-linecap="round" d="M-6-15L0-12L5-15"/>
            <path fill="var(--bs-white)" d="M-23-8Q0-6 25-10L21-4H-21Z"/>
            <path d="M-22-5H22Q19 0 13 0H-17Z"/>
            <path class="foam" d="M-18 2H11M17 2H22M39 1H47"/>
        </g>

        <!-- Each craft travels horizontally around a local origin at its waterline. -->
        <g transform="translate(0 118)">
            <g class="yacht" transform="translate(231 0)">
                <path class="foam" d="M-99 2H-25M-76 5H-54M39 1H54"/>
                <g class="swell">
                    <path fill="var(--bs-white)" d="M8-97L5-13H-53Q-13-47 8-97ZM14-75L51-14H13Z"/>
                    <path d="M9-99H11V-8H9ZM-60-9H61L47 1H-45Z"/>
                    <path class="pennant" fill="var(--bs-warning)" d="M11-99Q17-100 22-98T32-96Q26-95 22-94T11-91Z"/>
                </g>
            </g>
        </g>

        <path class="wave" fill="var(--bs-info)" opacity=".6" d="M-30 122Q60 106 177 123T386 122T550 116V166H-30Z"/>
        <path d="M0 139Q88 155 212 135T425 134T520 137V166H0Z" opacity=".78"/>

        <!-- The launch heads left with its bow lifted and an outboard at the stern. -->
        <g transform="translate(0 133)">
            <g class="crossing launch">
                <path class="foam" d="M25 0H116M42 4H86M101 4H139M-39 1H-8"/>
                <g class="chop">
                    <path fill="var(--bs-dark)" d="M31-15H43L41-2H34ZM-21-12L-8-26H9L17-10Z"/>
                    <path fill="var(--bs-info)" d="M-16-13L-7-23H5L9-12Z"/>
                    <circle cx="16" cy="-24" r="4" fill="var(--bs-dark)"/>
                    <path stroke="var(--bs-dark)" stroke-width="5" stroke-linecap="round" fill="none" d="M19-11L16-18L10-16"/>
                    <path fill="var(--bs-white)" d="M-55-15L33-10L30 0H-27Q-44-3-55-15Z"/>
                    <path fill="var(--bs-danger)" d="M-48-9L32-6L31-2H-33Z"/>
                    <path class="spray" fill="var(--bs-white)" d="M27 1Q52-15 77-9Q57-9 51 1ZM-35 0Q-24-8-13-6L-24 1Z"/>
                </g>
            </g>
        </g>

        <path class="wave near" d="M-30 143Q72 125 199 149T430 149T550 146V166H-30Z"/>
        <path class="foam glints" d="M88 136H118M143 125H196M264 144H320M331 144H341M397 155H427"/>

        <!-- Raked mast, battened sail, rider leaning back against the boom. -->
        <g transform="translate(0 148)">
            <g class="crossing windsurf">
                <path class="foam" d="M-98 2H-17M-65 5H-39"/>
                <g class="chop">
                    <g transform="translate(9 0)">
                        <path fill="var(--bs-warning)" d="M9-4L-12-90Q-33-69-33-32L-24-18Z"/>
                        <path fill="var(--bs-danger)" d="M-12-90L-5-61L-29-60Q-23-80-12-90ZM-33-32L3-25L9-4L-24-18Z"/>
                        <path fill="var(--bs-white)" opacity=".85" d="M-30-56L-5-57L1-31L-31-36Z"/>
                        <path stroke="var(--bs-dark)" stroke-width="3" fill="none" d="M-12-90L9-3M-32-37Q-18-42 0-43"/>
                    </g>
                    <g stroke="var(--bs-dark)" stroke-linejoin="round" stroke-linecap="round" fill="none">
                        <path stroke-width="3.5" d="M-29-36L-18-34L-12-40M-29-37L-4-42"/>
                        <path stroke-width="5" d="M-22-21L-11-16L2-5M-22-21L-17-13L-20-5"/>
                        <path stroke-width="9" d="M-22-21L-30-36"/>
                    </g>
                    <circle cx="-30" cy="-45" r="5" fill="var(--bs-dark)"/>
                    <path fill="var(--bs-white)" d="M-41-5H21L39-9Q32 0 14 0H-36Z"/>
                    <path class="spray" fill="var(--bs-white)" d="M-34 1Q-60-13-77-9Q-58-8-53 1Z"/>
                </g>
            </g>
        </g>

        <!-- A wing foiler rides above the surface. Only the foil mast cuts the water. -->
        <g transform="translate(0 150)">
            <g class="crossing foil">
                <path class="foam" d="M-47 2H-18M-12 0H0"/>
                <g class="lift">
                    <path stroke="var(--bs-dark)" stroke-width="3" d="M-6-13L-8 5"/>
                    <path fill="var(--bs-dark)" opacity=".45" d="M-16 4H10L5 7H-12Z"/>
                    <path fill="var(--bs-white)" d="M-25-18H17L28-22Q26-13 13-13H-20Z"/>
                    <path fill="var(--bs-info)" d="M-31-77Q-2-106 30-84Q49-69 43-37Q26-55-2-59Q-12-72-31-77Z"/>
                    <path fill="var(--bs-white)" opacity=".9" d="M-19-78Q0-91 22-82L1-64Q-8-74-19-78ZM29-78Q40-65 39-50L19-65Z"/>
                    <path fill="none" stroke="var(--bs-danger)" stroke-width="6" stroke-linecap="round" d="M-31-77Q-2-106 30-84Q49-69 43-37M30-84L-2-59"/>
                    <g fill="none" stroke="var(--bs-dark)" stroke-linecap="round" stroke-linejoin="round">
                        <path stroke-width="5" d="M-9-36L6-31L10-19M-9-36L-7-28L-15-19"/>
                        <path stroke-width="3.5" d="M-12-53L-2-60M-12-51L6-55L16-72"/>
                    </g>
                    <path fill="var(--bs-dark)" d="M-13-33L-18-51Q-17-58-9-56L-4-39L-5-34Z"/>
                    <circle cx="-13" cy="-61" r="5" fill="var(--bs-dark)"/>
                </g>
            </g>
        </g>
        <!-- The bar is the shared pivot. The canopy steers independently of the rider. -->
        <g transform="translate(0 146)">
            <g class="crossing kiteboard">
                <g class="kite-wake">
                    <path class="foam" d="M-83 2H-17M-64 5H-40"/>
                    <path class="spray" fill="var(--bs-white)" d="M-18 0Q-43-16-67-13Q-47-10-39-4L-53-5L-39 0Z"/>
                </g>
                <g transform="translate(3 -40)">
                    <g class="kite-jump">
                        <g class="kite-rig">
                            <path fill="none" stroke="currentColor" stroke-width="1.2" d="M-10 0L-31.45-144.95M10 0L31.45-144.95"/>
                            <g transform="translate(0 -105) scale(.85)">
                                <path fill="var(--bs-danger)" d="M-37-47C-53-122 53-122 37-47L29-51C30-94-30-94-29-51Z"/>
                                <path fill="var(--bs-warning)" d="M-28-91Q0-115 28-91L20-74Q0-92-20-74Z"/>
                                <path fill="var(--bs-white)" d="M-10-102Q0-105 10-102L7-82H-7Z"/>
                                <path fill="none" stroke="var(--bs-dark)" stroke-width="3" stroke-linecap="round"
                                      d="M-37-47C-53-122 53-122 37-47"/>
                            </g>
                            <path stroke="var(--bs-white)" stroke-width="4" stroke-linecap="round" d="M-11 0H11"/>
                            <path stroke="var(--bs-danger)" stroke-width="4" stroke-linecap="round" d="M-11 0H-5"/>
                            <path stroke="var(--bs-info)" stroke-width="4" stroke-linecap="round" d="M5 0H11"/>
                        </g>
                        <g class="kite-roll" fill="var(--bs-dark)">
                            <g class="kite-tuck">
                                <g fill="none" stroke="var(--bs-dark)" stroke-linejoin="round" stroke-linecap="round">
                                    <path stroke-width="8" d="M-21 7L-14 21"/>
                                    <path class="kite-legs" stroke-width="5" d="M-14 21L-7 27L-13 36M-14 21L0 25L9 35"/>
                                </g>
                                <circle cx="-21" cy="-2" r="5"/>
                                <path class="kite-deck" fill="var(--bs-white)" d="M-31 33Q-5 39 26 30L21 36Q-3 43-27 38Z"/>
                            </g>
                            <g fill="none" stroke="var(--bs-dark)" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5">
                                <path class="kite-front" d="M-21 7L-11 4L-2-5"/>
                                <path class="kite-back" d="M-21 7L-8 10L2 5"/>
                            </g>
                        </g>
                    </g>
                </g>
            </g>
        </g>

        <!-- Clip the diver at the foreground waterline between the two board crossings. -->
        <g class="dive-site" transform="translate(136 0)">
            <svg x="0" y="94" width="90" height="64" overflow="hidden">
                <g transform="translate(45 64)">
                    <g class="snorkeller">
                        <ellipse cy="-11" rx="19" ry="22" fill="var(--bs-dark)"/>
                        <path d="M-16-21Q-11-32 1-30" fill="none" stroke="var(--bs-primary)" stroke-width="3" stroke-linecap="round"/>
                        <path d="M3-3H17Q26-3 26-13V-39" stroke="var(--bs-warning)" stroke-width="5" fill="none"/>
                        <rect x="22.5" y="-45" width="7" height="9" rx="2" fill="var(--bs-danger)"/>
                        <path d="M-19-16H26" stroke="var(--bs-info)" stroke-width="4"/>
                        <g fill="var(--bs-white)" stroke="var(--bs-info)" stroke-width="3">
                            <circle cx="-9" cy="-16" r="9"/>
                            <circle cx="9" cy="-16" r="9"/>
                        </g>
                        <g class="glance" fill="var(--bs-dark)">
                            <circle cx="-9" cy="-16" r="3.8"/>
                            <circle cx="9" cy="-16" r="3.8"/>
                        </g>
                    </g>
                    <g class="bubbles" stroke="var(--bs-white)" stroke-width="1.6" fill="var(--bs-info)" fill-opacity=".5">
                        <circle cx="-13" cy="0" r="3"/>
                        <circle cx="3" cy="0" r="5"/>
                        <circle cx="14" cy="0" r="2.5"/>
                    </g>
                </g>
            </svg>
            <path class="foam ripple" d="M15 158Q45 156 75 158M33 162H60"/>
        </g>
    </svg>
`;
if (typeof module !== "undefined") module.exports = coast;
