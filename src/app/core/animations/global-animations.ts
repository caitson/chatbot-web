import {animate, group, query, sequence, stagger, state, style, transition, trigger} from '@angular/animations';

export const Anims = [

  trigger('openClose', [
    transition('closed => open', [
        style({ opacity: 0, transform: 'translateY(-30px)'}),
        animate('100ms ease-out',
            style({opacity: '*', transform: 'translateY(0)'}))
    ]),
    transition('open => closed', [
        style({ opacity: '*', transform: 'translateY(0)'}),
        animate('100ms ease-out',
            style({opacity: 0, transform: 'translateY(-30px)'}))
    ])
]),

  trigger("dropDownMenu", [
    transition(":enter", [
      style({ height: 0, overflow: "hidden" }),
      query(".menu-button", [
        style({ opacity: 0, transform: "translateY(-50px)" })
      ]),
      sequence([
        animate("200ms", style({ height: "*" })),
        query(".menu-button", [
          stagger(-50, [
            animate("400ms ease", style({ opacity: 1, transform: "none" }))
          ])
        ])
      ])
    ]),

    transition(":leave", [
      style({ height: "*", overflow: "hidden" }),
      query(".menu-button", [style({ opacity: 1, transform: "none" })]),
      sequence([
        query(".menu-button", [
          stagger(50, [
            animate(
              "400ms ease",
              style({ opacity: 0, transform: "translateY(-50px)" })
            )
          ])
        ]),
        animate("200ms", style({ height: 0 }))
      ])
    ])
  ]),

  trigger('indicatorRotate', [
    state('collapsed', style({ transform: 'rotate(0deg)' })),
    state('expanded', style({ transform: 'rotate(180deg)' })),
    transition('expanded <=> collapsed',
        animate('225ms cubic-bezier(0.4,0.0,0.2,1)')
    ),
  ]),

  trigger('cardAnim', [
    transition('void => *', [
      style({ height: 0, opacity: 0 }),
      animate('200ms', style({ height: '*', opacity: '*'})),
      animate(9000),
    ]),

    transition('* => void', [
      animate(50, style({ transform: 'scale(1.05)' })),
      animate(50, style({ transform: 'scale(1)', opacity: 0.75 })),
      animate('120ms ease-out', style({ transform: 'scale(0.68)', opacity: 0})),
      animate('150ms ease-out', style({ height: 0, opacity: 0})
      ),
    ]),
  ]),

  trigger('routerAdmin', [
    transition('* => *', [
      query(':enter', [style({ opacity: 0, height: 0}),
          stagger(5, [animate('.6s ease')]),
        ], { optional: true }
      ),
    ]),
  ]),

  trigger('footer', [
    transition('void => *', [
      style({ backgroundColor: 'white', opacity: 0 }),
      animate(1500, style({ backgroundColor: 'white', opacity: 1 })
      ),
    ]),
  ]),

  trigger('expandedArrow', [
    state('true', style({ transform: 'rotate(0)' })),
    state('false', style({ transform: 'rotate(180deg)' })),
    transition('* <=> *', animate('300ms ease-out'))
  ]),

trigger("routerCustom", [
  transition(':enter', [
    style({opacity: 0, height: '90vh'}),
    animate(1000)
  ]),
  transition(':leave', [
    animate(250,
      style({opacity: 0, height: '*'})
      )
  ])

])

];
