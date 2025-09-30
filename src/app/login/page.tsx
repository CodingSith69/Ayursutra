"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { LogIn } from "lucide-react";
import { useAppContext } from "@/context/app-context";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  loginId: z.string().min(1, "Login ID is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof formSchema>;

function LoginForm({ role }: { role: "Patient" | "Practitioner" }) {
  const router = useRouter();
  const { toast } = useToast();
  const { getPatientByLogin, getPractitionerCentreByLogin } = useAppContext();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      loginId: "",
      password: "",
    },
  });

  function onSubmit(values: LoginFormValues) {
    if (role === "Patient") {
      const patient = getPatientByLogin(values.loginId);
      if (patient) {
        toast({
          title: "Login Successful",
          description: `Welcome back, ${patient.name}!`,
        });
        router.push(`/patient/${patient.id}`);
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: "Invalid login ID or password.",
        });
      }
    } else {
      const practitioner = getPractitionerCentreByLogin(values.loginId);
      if (practitioner) {
        toast({
          title: "Login Successful",
          description: `Welcome back, ${practitioner.centreName}!`,
        });
        router.push(`/practitioner/${practitioner.loginId}`);
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: "Invalid login ID or password.",
        });
      }
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="loginId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Login ID</FormLabel>
              <FormControl>
                <Input
                  placeholder={`Enter your ${role.toLowerCase()} ID`}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" size="lg">
          <LogIn className="mr-2 h-5 w-5" /> Login as {role}
        </Button>
      </form>
    </Form>
  );
}

export default function LoginPage() {
  const [defaultTab, setDefaultTab] = useState("patient");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // This only runs on the client side
    setIsClient(true);

    // Get the role from URL search params
    const searchParams = new URLSearchParams(window.location.search);
    const role = searchParams.get("role");
    if (role === "practitioner" || role === "patient") {
      setDefaultTab(role);
    }
  }, []);

  // Show a loading state until we're on the client
  if (!isClient) {
    return (
      <div className="container mx-auto flex min-h-[80vh] items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-headline">
                Loading...
              </CardTitle>
              <CardDescription>
                Please wait while we load the login page.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto flex min-h-[80vh] items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <Tabs
          value={defaultTab}
          onValueChange={setDefaultTab}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="patient">Patient</TabsTrigger>
            <TabsTrigger value="practitioner">Practitioner</TabsTrigger>
          </TabsList>
          <TabsContent value="patient">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-headline">
                  Patient Login
                </CardTitle>
                <CardDescription>
                  Access your therapy schedule and progress.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LoginForm role="Patient" />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="practitioner">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-headline">
                  Practitioner Login
                </CardTitle>
                <CardDescription>
                  Access your dashboard and manage patients.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LoginForm role="Practitioner" />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
