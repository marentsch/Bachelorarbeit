import { NextResponse } from 'next/server';
import { getCustomers, getCustomerById, createCustomer, updateCustomer, deleteCustomer, searchCustomers } from '../../../lib/db';

export async function GET(request: Request) {
    try {
        const url = new URL(request.url);
        const searchParams = url.searchParams;
        const query = searchParams.get('query') || '';
        const status = searchParams.get('status') as 'Aktiv' | 'Inaktiv' | null;

        let customers;
        if (query || status) {
            customers = await searchCustomers(query, status ?? undefined);
        } else {
            customers = await getCustomers();
        }

        return NextResponse.json(customers);
    } catch (error) {
        console.error(error);
        return NextResponse.error();
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        const customer = await createCustomer(data);
        return NextResponse.json(customer, { status: 201 });
    } catch (error) {
        console.error(error);
        return NextResponse.error();
    }
}

export async function PUT(request: Request) {
    try {
        const { id, ...data } = await request.json();
        const customer = await updateCustomer(id, data);
        if (!customer) {
            return NextResponse.json({ error: 'Kunde nicht gefunden' }, { status: 404 });
        }
        return NextResponse.json(customer);
    } catch (error) {
        console.error(error);
        return NextResponse.error();
    }
}

export async function DELETE(request: Request) {
    try {
        const { id } = await request.json();
        const success = await deleteCustomer(id);
        if (!success) {
            return NextResponse.json({ error: 'Kunde nicht gefunden' }, { status: 404 });
        }
        return NextResponse.json({ message: 'Kunde erfolgreich gelöscht' });
    } catch (error) {
        console.error(error);
        return NextResponse.error();
    }
}