/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'home': {
    methods: ["GET","HEAD"],
    pattern: '/',
    tokens: [{"old":"/","type":0,"val":"/","end":""}],
    types: placeholder as Registry['home']['types'],
  },
  'produits.index': {
    methods: ["GET","HEAD"],
    pattern: '/produits',
    tokens: [{"old":"/produits","type":0,"val":"produits","end":""}],
    types: placeholder as Registry['produits.index']['types'],
  },
  'produits.store': {
    methods: ["POST"],
    pattern: '/produits',
    tokens: [{"old":"/produits","type":0,"val":"produits","end":""}],
    types: placeholder as Registry['produits.store']['types'],
  },
  'produits.show': {
    methods: ["GET","HEAD"],
    pattern: '/produits/:id',
    tokens: [{"old":"/produits/:id","type":0,"val":"produits","end":""},{"old":"/produits/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['produits.show']['types'],
  },
  'produits.update': {
    methods: ["PUT"],
    pattern: '/produits/:id',
    tokens: [{"old":"/produits/:id","type":0,"val":"produits","end":""},{"old":"/produits/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['produits.update']['types'],
  },
  'produits.destroy': {
    methods: ["DELETE"],
    pattern: '/produits/:id',
    tokens: [{"old":"/produits/:id","type":0,"val":"produits","end":""},{"old":"/produits/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['produits.destroy']['types'],
  },
  'produits.changeStatut': {
    methods: ["PATCH"],
    pattern: '/produits/:id/statut',
    tokens: [{"old":"/produits/:id/statut","type":0,"val":"produits","end":""},{"old":"/produits/:id/statut","type":1,"val":"id","end":""},{"old":"/produits/:id/statut","type":0,"val":"statut","end":""}],
    types: placeholder as Registry['produits.changeStatut']['types'],
  },
  'produits.updateStock': {
    methods: ["PATCH"],
    pattern: '/produits/:id/stock',
    tokens: [{"old":"/produits/:id/stock","type":0,"val":"produits","end":""},{"old":"/produits/:id/stock","type":1,"val":"id","end":""},{"old":"/produits/:id/stock","type":0,"val":"stock","end":""}],
    types: placeholder as Registry['produits.updateStock']['types'],
  },
  'new_account.create': {
    methods: ["GET","HEAD"],
    pattern: '/signup',
    tokens: [{"old":"/signup","type":0,"val":"signup","end":""}],
    types: placeholder as Registry['new_account.create']['types'],
  },
  'new_account.store': {
    methods: ["POST"],
    pattern: '/signup',
    tokens: [{"old":"/signup","type":0,"val":"signup","end":""}],
    types: placeholder as Registry['new_account.store']['types'],
  },
  'session.create': {
    methods: ["GET","HEAD"],
    pattern: '/login',
    tokens: [{"old":"/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['session.create']['types'],
  },
  'session.store': {
    methods: ["POST"],
    pattern: '/login',
    tokens: [{"old":"/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['session.store']['types'],
  },
  'session.destroy': {
    methods: ["POST"],
    pattern: '/logout',
    tokens: [{"old":"/logout","type":0,"val":"logout","end":""}],
    types: placeholder as Registry['session.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
