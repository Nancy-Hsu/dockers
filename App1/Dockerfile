FROM mcr.microsoft.com/dotnet/sdk:7.0 AS build-env
WORKDIR /App


# Copy everything
COPY . ./
# Restore as distinct layers
RUN dotnet restore DotNet.Docker.csproj
# Build and publish a release
RUN dotnet publish DotNet.Docker.csproj -c Release -o out


# Build runtime image
FROM mcr.microsoft.com/dotnet/aspnet:7.0
WORKDIR /App
COPY --from=build-env /App/out .

RUN apt-get update && apt-get upgrade -y
ENTRYPOINT ["dotnet", "DotNet.Docker.dll"]
