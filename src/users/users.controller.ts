import {
  Controller,
  Get,
  Post,
  Patch,
  Put,
  Delete,
  Param,
  Query,
  Body,
  Req,
  Ip,
  Headers,
  ParseIntPipe,
  DefaultValuePipe,
  ValidationPipe,
} from '@nestjs/common';
import type { Request } from 'express';
import { CreateUserDto } from './dtos/create-user.dto';
import { GetUsersParamsDto } from './dtos/get-users-params.dto';
import { PatchUserDto } from './dtos/patch-user.dto';

@Controller('users')
export class UsersController {

    // @Get('/{:id}/')
    // public getUsers(@Param() params:any , @Query() query:any) {
    //   console.log(params);
    //   console.log(query);
    //   return 'You send get request to users endpoint';
    // }


  //  @Get('/{:id}/{:optional}/')
  //  public getUsers(
  //   @Param('id', ParseIntPipe) id: Number | undefined, 
  //   @Query('limit',new DefaultValuePipe(10) ,ParseIntPipe) limit: number,
  //   @Query('page', new DefaultValuePipe(1) ,ParseIntPipe) page: number
  // ) {
  //    console.log(id);
  //    console.log(page);
  //    console.log(limit);
  //    return 'You send get request to users endpoint';
  // }
  
  // Using DTO for validation and transformation

   @Get('/{:id}/{:optional}/')
   public getUsers(
    @Param() getUserParamDto: GetUsersParamsDto | undefined, 
    @Query('limit',new DefaultValuePipe(10) ,ParseIntPipe) limit: number,
    @Query('page', new DefaultValuePipe(1) ,ParseIntPipe) page: number
  ) {
     console.log(getUserParamDto);
     console.log(page);
     console.log(limit);
     return 'You send get request to users endpoint';
  }

  //   @Post()
  //   public createUsers(@Body() request:any) {
  //     console.log(request);
  //     return 'You send post request to users endpoint';
  //   }

  // @Post()
  // public createUsers(
  //   @Req() request: Request,
  //   @Headers() headers: any,
  //   @Ip() ip: string
  // ) {
  //   console.log(request);
  //   console.log(headers);
  //   console.log(ip);
  //   return 'You send post request to users endpoint';
  // }

  // @Post()
  // public createUsers(
  //   @Body(new ValidationPipe()) createUserDto: CreateUserDto,
  //   @Headers() headers: any,
  //   @Ip() ip: string
  // ) {
  //   console.log(createUserDto);
  //   console.log(headers);
  //   console.log(ip);
  //   return 'You send post request to users endpoint';
  // }

  ///////// Added global validationPipe so no need to add it in each endpoint

  @Post()
  public createUsers(
    @Body() createUserDto: CreateUserDto,
    @Headers() headers: any,
    @Ip() ip: string
  ) {
    console.log(createUserDto);
    console.log(headers);
    console.log(ip);
    return 'You send post request to users endpoint';
  }

  @Patch()
  public patchUsers(@Body() patchUserDto: PatchUserDto) {
    return patchUserDto
  }
}
